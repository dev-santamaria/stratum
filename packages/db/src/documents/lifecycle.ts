/**
 * ============================================================================
 * STRATUM DOCUMENT LIFECYCLE & NAMING RUNTIME (`packages/db/src/documents/lifecycle.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Reusable server-side helpers for Hono routes managing Frappe-style
 *   Submittable Documents:
 *     - Atomic Naming Series code generation (`generateDocumentCode`)
 *     - Amendment suffix formatting (`formatAmendedCode`: `-1`, `-2`, ...)
 *     - Strict state-machine validation (`DRAFT -> SUBMITTED -> CANCELLED`)
 *     - Immutable transition logging into `document_status_logs`
 * ============================================================================
 */

import { sql } from "drizzle-orm";
import type { Database } from "../client";
import { documentStatusLogs } from "../schema/documents";
import type { NamingSeriesKey, SubmittableDocumentType } from "./series-catalog";

export type DocStatus = "DRAFT" | "SUBMITTED" | "CANCELLED";

/** Frappe-compatible numeric docstatus mapping for UI badges & API serialization. */
export const DOC_STATUS_CODE: Record<DocStatus, 0 | 1 | 2> = {
  DRAFT: 0,
  SUBMITTED: 1,
  CANCELLED: 2,
};

/**
 * Allowed state transitions matching Frappe's Submittable state machine:
 *   - DRAFT     -> SUBMITTED  (Commit / Approve)
 *   - SUBMITTED -> CANCELLED  (Void / Reverse)
 *   - CANCELLED -> (terminal; must create an Amended Draft via `amendedFromId`)
 */
const ALLOWED_TRANSITIONS: Record<DocStatus, readonly DocStatus[]> = {
  DRAFT: ["SUBMITTED"],
  SUBMITTED: ["CANCELLED"],
  CANCELLED: [],
};

export function canTransitionDocStatus(from: DocStatus, to: DocStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function assertValidDocTransition(from: DocStatus, to: DocStatus): void {
  if (!canTransitionDocStatus(from, to)) {
    throw new Error(
      `Invalid document lifecycle transition: ${from} -> ${to}. ` +
        (from === "CANCELLED"
          ? "Cancelled documents are terminal; create an Amended Draft instead."
          : `Allowed targets from ${from}: ${ALLOWED_TRANSITIONS[from].join(", ") || "none"}.`)
    );
  }
}

export function assertCanSoftDelete(status: DocStatus): void {
  if (status === "SUBMITTED") {
    throw new Error(
      "Cannot delete a SUBMITTED document. Cancel the document first before soft-deleting."
    );
  }
}

/**
 * Formats a Frappe-style amended document code:
 *   - `STR-INV-2026-00012`   + amendment 1 -> `STR-INV-2026-00012-1`
 *   - `STR-INV-2026-00012-1` + amendment 2 -> `STR-INV-2026-00012-2`
 */
export function formatAmendedCode(
  sourceCode: string,
  nextAmendmentNumber: number
): string {
  const baseCode = sourceCode.replace(/-\d+$/, "");
  return `${baseCode}-${nextAmendmentNumber}`;
}

/**
 * Atomically allocates the next formatted document code from PostgreSQL's
 * `public.next_naming_series(series_key, org_id)` function (row-level locked
 * via `FOR UPDATE` so concurrent requests never collide).
 */
export async function generateDocumentCode(
  db: Database,
  seriesKey: NamingSeriesKey | string,
  organizationId?: string | null
): Promise<string> {
  const result = await db.execute<{ next_code: string }>(
    sql`SELECT public.next_naming_series(${seriesKey}, ${organizationId ?? null}) AS next_code`
  );
  const row = result[0];
  if (!row?.next_code) {
    throw new Error(`Failed to generate naming series code for key: ${seriesKey}`);
  }
  return row.next_code;
}

/** Builds standardized column patch for transitioning DRAFT -> SUBMITTED. */
export function buildSubmitPatch(actorId: string) {
  return {
    docStatus: "SUBMITTED" as const,
    submittedAt: new Date(),
    submittedById: actorId,
  };
}

/** Builds standardized column patch for transitioning SUBMITTED -> CANCELLED. */
export function buildCancelPatch(actorId: string, reason: string) {
  if (!reason.trim()) {
    throw new Error("A cancellation reason is required to cancel a submitted document.");
  }
  return {
    docStatus: "CANCELLED" as const,
    cancelledAt: new Date(),
    cancelledById: actorId,
    cancellationReason: reason.trim(),
  };
}

/** Builds standardized column patch for soft-deleting a DRAFT or CANCELLED document. */
export function buildSoftDeletePatch(currentStatus: DocStatus, actorId: string) {
  assertCanSoftDelete(currentStatus);
  return {
    deletedAt: new Date(),
    deletedById: actorId,
  };
}

/** Appends an immutable entry to `document_status_logs`. */
export async function recordDocumentStatusLog(
  db: Database,
  entry: {
    documentType: SubmittableDocumentType | string;
    documentId: string;
    documentCode?: string | null;
    organizationId?: string | null;
    action:
      | "CREATE_DRAFT"
      | "SUBMIT"
      | "CANCEL"
      | "AMEND"
      | "SOFT_DELETE"
      | "RESTORE";
    fromStatus?: DocStatus | null;
    toStatus: DocStatus;
    actorId?: string | null;
    reason?: string | null;
    snapshot?: Record<string, unknown>;
  }
) {
  await db.insert(documentStatusLogs).values({
    documentType: entry.documentType,
    documentId: entry.documentId,
    documentCode: entry.documentCode ?? null,
    organizationId: entry.organizationId ?? null,
    action: entry.action,
    fromStatus: entry.fromStatus ?? null,
    toStatus: entry.toStatus,
    actorId: entry.actorId ?? null,
    reason: entry.reason ?? null,
    snapshot: entry.snapshot ?? {},
  });
}
