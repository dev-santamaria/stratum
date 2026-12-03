/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: BILLING, PAYMENTS, ESCROW & INVOICING (`billing.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Accounting-grade financial infrastructure covering recurring institutional
 *   subscriptions, multi-rail payment processing (M-Pesa, Stripe, Paystack,
 *   Flutterwave, Bank Wire), bilateral settlement escrow, and formal VAT/tax
 *   invoices.
 *
 * WHY WE NEED THIS MODULE:
 *   - Stratum monetizes across four distinct streams: SaaS Intelligence
 *     subscriptions, single-dossier digital purchases, multi-vendor marketplace
 *     commissions, and B2B Deal Room brokerage/escrow fees.
 *   - Financial records demand strict accounting immutability—never hard-delete
 *     an invoice, payment entry, or escrow mandate!
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE ACCOUNTING DOCUMENTS (Draft -> Submitted -> Cancelled -> Amended):
 *     * `invoices`                   (Naming Series: `STR-INV-.YYYY.-.#####` in `invoiceNumber`)
 *     * `payment_transactions`       (Naming Series: `STR-PAY-.YYYY.-.#####` in `docCode`)
 *     * `escrow_accounts`            (Naming Series: `STR-ESC-.YYYY.-.#####` in `docCode`)
 *     * `organization_subscriptions` (Naming Series: `STR-SUB-.YYYY.-.#####` in `docCode`)
 *   - MASTER CATALOG TABLE (Non-Submittable):
 *     * `subscription_plans`
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  integer,
  numeric,
  timestamp,
  jsonb,
  uuid,
  index,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { currencies } from "./geo";
import { auctions, orders } from "./market";
import { dealRooms } from "./intermediation";
import {
  billingIntervalEnum,
  escrowStatusEnum,
  invoiceStatusEnum,
  orgTierEnum,
  paymentProviderEnum,
  paymentStatusEnum,
  subscriptionStatusEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Subscription Plans (`subscription_plans`)
 *
 * WHAT: Commercial pricing tiers for institutional intelligence & API access.
 * WHY:  Centralizes seat limits, monthly API quotas, and report credit allowances
 *       so entitlement checks don't hardcode plan limits in application code.
 */
export const subscriptionPlans = pgTable(
  "subscription_plans",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    code: varchar("code", { length: 48 }).unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    tier: orgTierEnum("tier").notNull(),
    billingInterval: billingIntervalEnum("billing_interval")
      .default("MONTHLY")
      .notNull(),
    priceAmount: numeric("price_amount", { precision: 12, scale: 2 }).notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    seatLimit: integer("seat_limit").default(5).notNull(),
    apiMonthlyLimit: integer("api_monthly_limit").default(10000).notNull(),
    reportCreditsMonthly: integer("report_credits_monthly").default(2).notNull(),
    features: jsonb("features").$type<string[]>().default([]).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_sub_plans_currency").on(table.currencyCode),
    index("idx_sub_plans_tier").on(table.tier),
    index("idx_sub_plans_active").on(table.isActive),
  ]
);

/**
 * Organization Subscriptions (`organization_subscriptions`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Active institutional SaaS & research access contracts bound to a tenant.
 * WHY:  Formal B2B annual/quarterly contracts follow Draft -> Submitted ->
 *       Cancelled -> Amended (upgrade/renewal amendment chain).
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `SUBSCRIPTION` -> `STR-SUB-.YYYY.-.#####` (stored in `docCode`).
 */
export const organizationSubscriptions = pgTable(
  "organization_subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-SUB-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    planId: uuid("plan_id")
      .references(() => subscriptionPlans.id, { onDelete: "restrict" })
      .notNull(),
    status: subscriptionStatusEnum("status").default("TRIALING").notNull(),
    currentPeriodStart: timestamp("current_period_start", {
      withTimezone: true,
    }).notNull(),
    currentPeriodEnd: timestamp("current_period_end", {
      withTimezone: true,
    }).notNull(),
    cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false).notNull(),
    externalProvider: paymentProviderEnum("external_provider"),
    externalCustomerId: text("external_customer_id"),
    externalSubscriptionId: text("external_subscription_id").unique(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => organizationSubscriptions.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_org_subs_org").on(table.organizationId),
    index("idx_org_subs_plan").on(table.planId),
    index("idx_org_subs_status").on(table.status),
    ...submittableLifecycleIndexes("org_subs", table),
  ]
);

/**
 * Payment Transactions (`payment_transactions`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Unified payment entries across M-Pesa, Stripe, Paystack, Flutterwave,
 *       Bank Wire, and Escrow (analogous to Frappe Payment Entry).
 * WHY:  Once a payment webhook settles, submitting locks the accounting record;
 *       chargebacks or refunds cancel the entry with full webhook provenance.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `PAYMENT` -> `STR-PAY-.YYYY.-.#####` (stored in `docCode`).
 */
export const paymentTransactions = pgTable(
  "payment_transactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-PAY-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    subscriptionId: uuid("subscription_id").references(
      () => organizationSubscriptions.id,
      { onDelete: "set null" }
    ),
    dealRoomId: uuid("deal_room_id").references(() => dealRooms.id, {
      onDelete: "set null",
    }),
    payerUserId: text("payer_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    provider: paymentProviderEnum("provider").notNull(),
    /** External gateway receipt/charge ID (e.g. M-Pesa receipt or Stripe pi_...). */
    providerReference: text("provider_reference").unique().notNull(),
    amount: numeric("amount", { precision: 16, scale: 2 }).notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .notNull(),
    status: paymentStatusEnum("status").default("PENDING").notNull(),
    paymentMethodSummary: text("payment_method_summary"),
    failureReason: text("failure_reason"),
    rawWebhookPayload: jsonb("raw_webhook_payload")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => paymentTransactions.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_payment_tx_order").on(table.orderId),
    index("idx_payment_tx_sub").on(table.subscriptionId),
    index("idx_payment_tx_deal_room").on(table.dealRoomId),
    index("idx_payment_tx_payer").on(table.payerUserId),
    index("idx_payment_tx_org").on(table.organizationId),
    index("idx_payment_tx_currency").on(table.currencyCode),
    index("idx_payment_tx_status").on(table.status),
    ...submittableLifecycleIndexes("payment_tx", table),
  ]
);

/**
 * Escrow Accounts (`escrow_accounts`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Bilateral milestone-based escrow mandates protecting high-value B2B
 *       marketplace orders, wholesale auctions, and cross-border Deal Rooms.
 * WHY:  De-risks South-South trade by holding buyer funds until factory audit,
 *       port clearance, or cold-chain delivery milestones are verified.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `ESCROW` -> `STR-ESC-.YYYY.-.#####` (stored in `docCode`).
 */
export const escrowAccounts = pgTable(
  "escrow_accounts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-ESC-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    auctionId: uuid("auction_id").references(() => auctions.id, {
      onDelete: "set null",
    }),
    dealRoomId: uuid("deal_room_id").references(() => dealRooms.id, {
      onDelete: "set null",
    }),
    buyerOrganizationId: text("buyer_organization_id")
      .references(() => organizations.id)
      .notNull(),
    sellerOrganizationId: text("seller_organization_id")
      .references(() => organizations.id)
      .notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    totalAmount: numeric("total_amount", { precision: 16, scale: 2 }).notNull(),
    fundedAmount: numeric("funded_amount", { precision: 16, scale: 2 })
      .default("0.00")
      .notNull(),
    /** CHECK constraint enforces 0 <= releasedAmount <= totalAmount. */
    releasedAmount: numeric("released_amount", { precision: 16, scale: 2 })
      .default("0.00")
      .notNull(),
    stratumFeePct: numeric("stratum_fee_pct", { precision: 4, scale: 2 })
      .default("3.00")
      .notNull(),
    status: escrowStatusEnum("status").default("PENDING_FUNDING").notNull(),
    milestones: jsonb("milestones")
      .$type<
        Array<{
          label: string;
          pct: number;
          status: "PENDING" | "VERIFIED" | "RELEASED";
          releasedAt?: string;
        }>
      >()
      .default([])
      .notNull(),
    fundedAt: timestamp("funded_at", { withTimezone: true }),
    releasedAt: timestamp("released_at", { withTimezone: true }),
    disputeNotes: text("dispute_notes"),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => escrowAccounts.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_escrow_order").on(table.orderId),
    index("idx_escrow_auction").on(table.auctionId),
    index("idx_escrow_deal_room").on(table.dealRoomId),
    index("idx_escrow_buyer_org").on(table.buyerOrganizationId),
    index("idx_escrow_seller_org").on(table.sellerOrganizationId),
    index("idx_escrow_currency").on(table.currencyCode),
    index("idx_escrow_status").on(table.status),
    ...submittableLifecycleIndexes("escrow", table),
  ]
);

/**
 * Invoices (`invoices`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Formal tax/VAT invoices issued for orders, subscriptions, and bespoke
 *       commissioned research mandates (analogous to Frappe Sales Invoice).
 * WHY:  Tax authorities (KRA eTIMS, FIRS, SARS) forbid silent deletion or
 *       in-place tampering of issued invoices. Corrections MUST cancel the
 *       submitted invoice and amend into a revised invoice (`STR-INV-2026-00001-1`).
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `INVOICE` -> `STR-INV-.YYYY.-.#####` (stored in `invoiceNumber`).
 */
export const invoices = pgTable(
  "invoices",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-INV-2026-00001'). */
    invoiceNumber: varchar("invoice_number", { length: 64 }).unique().notNull(),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    orderId: uuid("order_id").references(() => orders.id, {
      onDelete: "set null",
    }),
    subscriptionId: uuid("subscription_id").references(
      () => organizationSubscriptions.id,
      { onDelete: "set null" }
    ),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    subtotalAmount: numeric("subtotal_amount", { precision: 14, scale: 2 }).notNull(),
    taxAmount: numeric("tax_amount", { precision: 14, scale: 2 })
      .default("0.00")
      .notNull(),
    totalAmount: numeric("total_amount", { precision: 14, scale: 2 }).notNull(),
    status: invoiceStatusEnum("status").default("OPEN").notNull(),
    lineItems: jsonb("line_items")
      .$type<
        Array<{ description: string; quantity: number; unitPrice: string; total: string }>
      >()
      .default([])
      .notNull(),
    dueAt: timestamp("due_at", { withTimezone: true }),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    pdfStoragePath: text("pdf_storage_path"),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => invoices.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_invoices_org").on(table.organizationId),
    index("idx_invoices_user").on(table.userId),
    index("idx_invoices_order").on(table.orderId),
    index("idx_invoices_sub").on(table.subscriptionId),
    index("idx_invoices_currency").on(table.currencyCode),
    index("idx_invoices_status").on(table.status),
    ...submittableLifecycleIndexes("invoices", table),
  ]
);
