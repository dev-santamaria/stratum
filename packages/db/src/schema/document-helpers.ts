/**
 * ============================================================================
 * STRATUM SCHEMA HELPER: FRAPPE-STYLE SUBMITTABLE LIFECYCLE (`document-helpers.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Provides a reusable, strongly typed column factory and index factory for
 *   the 20 formal "Submittable Document" tables across Stratum.
 *
 * WHY WE NEED THIS HELPER:
 *   1. Consistency: Guarantees every submittable document (Invoices, Orders,
 *      Research Projects, Surveys, Polls, Deal Rooms, Reports, Escrow, etc.)
 *      shares identical column names, FK delete behaviors, and index patterns.
 *   2. Zero Drift: Prevents individual modules from inventing ad-hoc cancel or
 *      soft-delete columns, allowing one generic Hono lifecycle service
 *      (`packages/db/src/documents/lifecycle.ts`) to manage all 20 DocTypes.
 *   3. Amendment Chains: Supports Frappe's `amended_from_id` + `amendment_number`
 *      pattern so cancelling `STR-INV-2026-00012` and amending it cleanly
 *      produces `STR-INV-2026-00012-1` with a verifiable lineage pointer.
 *
 * USAGE IN A SCHEMA FILE:
 *   ```ts
 *   export const myDoc = pgTable("my_docs", {
 *     id: uuid("id").defaultRandom().primaryKey(),
 *     docCode: varchar("doc_code", { length: 64 }).unique(), // Naming Series output
 *     ...submittableLifecycleColumns(),
 *     amendedFromId: uuid("amended_from_id").references((): AnyPgColumn => myDoc.id, { onDelete: "set null" }),
 *     ...
 *   }, (table) => [
 *     ...submittableLifecycleIndexes("my_docs", table),
 *   ]);
 *   ```
 * ============================================================================
 */

import {
  text,
  varchar,
  integer,
  timestamp,
  index,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { users } from "./core";
import { docStatusEnum } from "./enums";

/**
 * Shared Frappe-style document governance columns mixed into Submittable tables.
 *
 * Lifecycle States (`docStatus`):
 *   - `DRAFT`     (0): Mutable working state; may be edited or soft-deleted.
 *   - `SUBMITTED` (1): Committed institutional record; protected from direct deletion
 *                      by database CHECK constraint (`deleted_at IS NULL` while SUBMITTED).
 *   - `CANCELLED` (2): Reversed/voided record; may be amended into a new Draft or soft-deleted.
 */
export function submittableLifecycleColumns() {
  return {
    /** Naming series key that generated this document's code (e.g. 'INVOICE', 'ORDER'). */
    namingSeriesKey: varchar("naming_series_key", { length: 64 }),
    /** Frappe-style document status: DRAFT (0), SUBMITTED (1), CANCELLED (2). */
    docStatus: docStatusEnum("doc_status").default("DRAFT").notNull(),
    /** Revision depth in an amendment chain (0 = original, 1 = -1 amendment, 2 = -2, etc.). */
    amendmentNumber: integer("amendment_number").default(0).notNull(),
    /** Timestamp when the document was formally submitted (locked). */
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    /** User who formally submitted/approved the document. */
    submittedById: text("submitted_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Timestamp when a submitted document was cancelled/voided. */
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    /** User who cancelled the document. */
    cancelledById: text("cancelled_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Audited reason explaining why a submitted document was cancelled. */
    cancellationReason: text("cancellation_reason"),
    /** Soft-delete timestamp (DB CHECK enforces this can only be set on DRAFT or CANCELLED docs). */
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    /** User who soft-deleted the document. */
    deletedById: text("deleted_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
  };
}

/**
 * Generates mandatory B-tree indexes for all submittable lifecycle columns
 * (including every actor FK and the self-referencing `amendedFromId` FK) so
 * JOINs, CASCADE/SET NULL actions, and docStatus filtering stay fast.
 */
export function submittableLifecycleIndexes(
  prefix: string,
  table: {
    docStatus: AnyPgColumn;
    submittedById: AnyPgColumn;
    cancelledById: AnyPgColumn;
    deletedById: AnyPgColumn;
    amendedFromId: AnyPgColumn;
  }
) {
  return [
    index(`idx_${prefix}_doc_status`).on(table.docStatus),
    index(`idx_${prefix}_submitted_by`).on(table.submittedById),
    index(`idx_${prefix}_cancelled_by`).on(table.cancelledById),
    index(`idx_${prefix}_deleted_by`).on(table.deletedById),
    index(`idx_${prefix}_amended_from`).on(table.amendedFromId),
  ];
}
