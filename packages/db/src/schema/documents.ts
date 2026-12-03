/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: DOCUMENT NAMING SERIES & LIFECYCLE (`documents.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Implements Frappe/ERPNext-grade document governance across Stratum's
 *   institutional, research, commercial, and financial records:
 *     1. `naming_series`: Configurable, concurrency-safe human-readable document
 *        numbering (e.g. `STR-INV-2026-00001`, `STR-PRJ-2026-00012`,
 *        `STR-ORD-202604-00084`, `STR-DLR-2026-00005`).
 *     2. `document_status_logs`: Immutable audit ledger of every formal
 *        `DRAFT -> SUBMITTED -> CANCELLED -> AMENDED -> DELETED` transition.
 *
 * WHY WE NEED THIS MODULE:
 *   - UUID primary keys are ideal for distributed systems and joins, but
 *     researchers, auditors, finance teams, and clients reference documents by
 *     predictable institutional codes (e.g. "Please review INV-2026-00014" or
 *     "Amendment -1 of PRJ-2026-00003").
 *   - Concurrent API requests on Vercel/Hono must never collide on document
 *     numbers. Pairing `naming_series` with the atomic PostgreSQL function
 *     `public.next_naming_series()` (which acquires a short row-level
 *     `SELECT ... FOR UPDATE` lock) guarantees strict monotonic numbering.
 *   - In accounting, legal deal rooms, and audited research studies, you cannot
 *     silently overwrite or hard-delete a committed document. Instead, documents
 *     follow the Frappe Submittable pattern:
 *       DRAFT (0) -> SUBMITTED (1) -> CANCELLED (2) -> AMENDED (new DRAFT with `amended_from_id`)
 *     and soft-deletion (`deleted_at`) is blocked on SUBMITTED records at the
 *     database CHECK-constraint level.
 *
 * WHICH TABLES USE THIS:
 *   Only formal institutional/transactional "Submittable Documents" (20 tables:
 *   research_projects, surveys, field_campaigns, field_quality_audits, polls,
 *   deal_opportunities, deal_rooms, blog_posts, research_reports,
 *   research_briefs, orders, commercialization_orders, order_shipments,
 *   auctions, invoices, payment_transactions, escrow_accounts,
 *   organization_subscriptions, consultation_inquiries, job_postings).
 *   Pure lookup/junction/telemetry tables (currencies, tags, poll_votes,
 *   sessions, cart_items, etc.) deliberately omit docstatus overhead.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  integer,
  timestamp,
  jsonb,
  uuid,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { docStatusEnum, seriesResetPeriodEnum } from "./enums";

/**
 * Naming Series Registry (`naming_series`)
 *
 * Stores configurable document numbering patterns and their atomic counters.
 * Supports both platform-wide default series (`organizationId IS NULL`) and
 * tenant-specific series overrides for Enterprise organizations.
 *
 * Template tokens expanded by `public.next_naming_series()` and TS helpers:
 *   - `.YYYY.` -> 4-digit year (e.g. 2026)
 *   - `.YY.`   -> 2-digit year (e.g. 26)
 *   - `.MM.`   -> 2-digit month (01..12)
 *   - `.DD.`   -> 2-digit day (01..31)
 *   - `.#####` -> Zero-padded sequence counter (width controlled by `padLength`)
 *
 * Example: `STR-INV-.YYYY.-` with `padLength = 5` produces `STR-INV-2026-00001`.
 */
export const namingSeries = pgTable(
  "naming_series",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Canonical lookup key used by services (e.g. 'INVOICE', 'ORDER', 'RESEARCH_PROJECT'). */
    seriesKey: varchar("series_key", { length: 64 }).notNull(),
    /** Target table / DocType identifier (e.g. 'invoices', 'orders', 'research_projects'). */
    documentType: varchar("document_type", { length: 64 }).notNull(),
    /** Optional organization override; NULL denotes the global Stratum institutional default. */
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    /** Human-readable label shown in admin settings (e.g. 'Standard Tax Invoice Series'). */
    label: text("label").notNull(),
    /** Prefix template containing optional date tokens (e.g. 'STR-INV-.YYYY.-'). */
    prefixTemplate: varchar("prefix_template", { length: 64 }).notNull(),
    /** Number of zero-padded digits appended after the prefix (default 5 -> '00001'). */
    padLength: integer("pad_length").default(5).notNull(),
    /** Current monotonically increasing counter; locked via `FOR UPDATE` during allocation. */
    currentSequence: integer("current_sequence").default(0).notNull(),
    /** Reset cadence for `currentSequence` (NEVER, YEARLY, or MONTHLY). */
    resetPeriod: seriesResetPeriodEnum("reset_period").default("YEARLY").notNull(),
    /** Period key of the last reset (e.g. '2026' or '2026-04') used to trigger automatic rollover. */
    lastResetKey: varchar("last_reset_key", { length: 16 }),
    /** Marks the primary default series when multiple series exist for the same documentType. */
    isDefault: boolean("is_default").default(true).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_naming_series_unique_key_org").on(
      table.seriesKey,
      table.organizationId
    ),
    index("idx_naming_series_doc_type").on(table.documentType),
    index("idx_naming_series_org").on(table.organizationId),
  ]
);

/**
 * Document Status Logs (`document_status_logs`)
 *
 * Immutable compliance ledger recording every Frappe-style lifecycle action:
 *   - SUBMIT:  DRAFT (0) -> SUBMITTED (1)
 *   - CANCEL:  SUBMITTED (1) -> CANCELLED (2)
 *   - AMEND:   Creates a new DRAFT linked via `amended_from_id` (e.g. `STR-INV-2026-00001-1`)
 *   - DELETE:  Soft-deletes a DRAFT or CANCELLED document (`deleted_at = NOW()`)
 *   - RESTORE: Restores a soft-deleted DRAFT/CANCELLED document (`deleted_at = NULL`)
 *
 * WHY WE NEED THIS TABLE:
 *   Separates formal document state-machine audit history from generic system
 *   `audit_logs`, enabling rapid per-document timeline views in the UI ("Who
 *   submitted this invoice, when was it cancelled, and why?").
 */
export const documentStatusLogs = pgTable(
  "document_status_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Table / DocType name (e.g. 'invoices', 'orders', 'research_projects'). */
    documentType: varchar("document_type", { length: 64 }).notNull(),
    /** Primary key UUID of the affected document row. */
    documentId: uuid("document_id").notNull(),
    /** Human-readable naming series code at the time of transition (e.g. 'STR-INV-2026-00001'). */
    documentCode: varchar("document_code", { length: 64 }),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    /** Lifecycle action performed: 'CREATE_DRAFT', 'SUBMIT', 'CANCEL', 'AMEND', 'SOFT_DELETE', 'RESTORE'. */
    action: varchar("action", { length: 32 }).notNull(),
    fromStatus: docStatusEnum("from_status"),
    toStatus: docStatusEnum("to_status").notNull(),
    actorId: text("actor_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Mandatory justification for CANCEL / SOFT_DELETE / AMEND events. */
    reason: text("reason"),
    /** Optional diff or financial/scope snapshot captured at submission/cancellation time. */
    snapshot: jsonb("snapshot").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_doc_status_logs_doc").on(table.documentType, table.documentId),
    index("idx_doc_status_logs_code").on(table.documentCode),
    index("idx_doc_status_logs_org").on(table.organizationId),
    index("idx_doc_status_logs_actor").on(table.actorId),
    index("idx_doc_status_logs_created").on(table.createdAt),
  ]
);
