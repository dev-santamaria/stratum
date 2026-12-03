/**
 * ============================================================================
 * STRATUM DOCUMENT NAMING SERIES CATALOG (`packages/db/src/documents/series-catalog.ts`)
 * ============================================================================
 *
 * Canonical registry of all 20 institutional Naming Series seeded into
 * `public.naming_series`. Every Submittable Document table has a dedicated,
 * predictable human-readable code format (e.g. `STR-INV-2026-00001`).
 * ============================================================================
 */

export interface NamingSeriesSeedDef {
  seriesKey: string;
  documentType: string;
  label: string;
  prefixTemplate: string;
  padLength: number;
  resetPeriod: "NEVER" | "YEARLY" | "MONTHLY";
}

export const DEFAULT_NAMING_SERIES = [
  // Research & Field Operations
  {
    seriesKey: "RESEARCH_PROJECT",
    documentType: "research_projects",
    label: "Research Project Charter",
    prefixTemplate: "STR-PRJ-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "SURVEY",
    documentType: "surveys",
    label: "Survey Questionnaire Instrument",
    prefixTemplate: "STR-SRV-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "FIELD_CAMPAIGN",
    documentType: "field_campaigns",
    label: "Fieldwork Enumeration Campaign",
    prefixTemplate: "STR-CMP-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "FIELD_AUDIT",
    documentType: "field_quality_audits",
    label: "Field Quality Assurance Audit",
    prefixTemplate: "STR-AUD-.YYYY.-",
    padLength: 6,
    resetPeriod: "YEARLY",
  },
  // Stratum Polls
  {
    seriesKey: "POLL",
    documentType: "polls",
    label: "Stratum Public / Syndicated Poll",
    prefixTemplate: "STR-POL-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Intermediation & Deal Room
  {
    seriesKey: "DEAL_OPPORTUNITY",
    documentType: "deal_opportunities",
    label: "Commercial Deal Opportunity",
    prefixTemplate: "STR-OPP-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "DEAL_ROOM",
    documentType: "deal_rooms",
    label: "Bilateral Confidential Deal Room",
    prefixTemplate: "STR-DLR-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Editorial & Publications
  {
    seriesKey: "BLOG_POST",
    documentType: "blog_posts",
    label: "Editorial Essay / Field Dispatch",
    prefixTemplate: "STR-BLG-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "RESEARCH_REPORT",
    documentType: "research_reports",
    label: "Empirical Research Report / Dossier",
    prefixTemplate: "STR-RPT-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "RESEARCH_BRIEF",
    documentType: "research_briefs",
    label: "Research Scoping Brief / Blueprint",
    prefixTemplate: "STR-BRF-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Hybrid Marketplace & Commerce
  {
    seriesKey: "ORDER",
    documentType: "orders",
    label: "Marketplace Sales Order",
    prefixTemplate: "STR-ORD-.YYYY..MM.-",
    padLength: 5,
    resetPeriod: "MONTHLY",
  },
  {
    seriesKey: "COMM_ORDER",
    documentType: "commercialization_orders",
    label: "Commercialization Testbed Order",
    prefixTemplate: "STR-COR-.YYYY..MM.-",
    padLength: 5,
    resetPeriod: "MONTHLY",
  },
  {
    seriesKey: "SHIPMENT",
    documentType: "order_shipments",
    label: "Order Shipment / Delivery Note",
    prefixTemplate: "STR-SHP-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "AUCTION",
    documentType: "auctions",
    label: "B2B Trade Auction Lot",
    prefixTemplate: "STR-AUC-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Accounting, Billing & Escrow
  {
    seriesKey: "INVOICE",
    documentType: "invoices",
    label: "Institutional Tax / VAT Invoice",
    prefixTemplate: "STR-INV-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "PAYMENT",
    documentType: "payment_transactions",
    label: "Payment Entry / Receipt",
    prefixTemplate: "STR-PAY-.YYYY..MM.-",
    padLength: 6,
    resetPeriod: "MONTHLY",
  },
  {
    seriesKey: "ESCROW",
    documentType: "escrow_accounts",
    label: "Bilateral Escrow Settlement Mandate",
    prefixTemplate: "STR-ESC-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "SUBSCRIPTION",
    documentType: "organization_subscriptions",
    label: "Institutional Subscription Contract",
    prefixTemplate: "STR-SUB-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Operations & CRM
  {
    seriesKey: "INQUIRY",
    documentType: "consultation_inquiries",
    label: "Client Consultation / Mandate Inquiry",
    prefixTemplate: "STR-INQ-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "JOB_POSTING",
    documentType: "job_postings",
    label: "Talent / Field Fellowship Requisition",
    prefixTemplate: "STR-JOB-.YYYY.-",
    padLength: 4,
    resetPeriod: "YEARLY",
  },
  // Workforce, Volunteers & Research Paper Studio
  {
    seriesKey: "EMPLOYEE",
    documentType: "workforce_profiles",
    label: "Employee / Volunteer / Fellow Badge Code",
    prefixTemplate: "STR-EMP-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "VOLUNTEER_LOG",
    documentType: "volunteer_hours_logs",
    label: "Volunteer & Fellowship Hours Timesheet",
    prefixTemplate: "STR-LOG-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "ANNOUNCEMENT",
    documentType: "announcements",
    label: "Internal Portal Announcement / Bulletin",
    prefixTemplate: "STR-ANN-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "RESEARCH_PAPER",
    documentType: "research_papers",
    label: "Collaborative Research Paper Manuscript",
    prefixTemplate: "STR-PAP-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "PEER_REVIEW",
    documentType: "research_paper_reviews",
    label: "Formal Peer Review Evaluation",
    prefixTemplate: "STR-REV-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "TASK",
    documentType: "workspace_tasks",
    label: "Portal Research / Operations Task",
    prefixTemplate: "STR-TSK-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  // Research Ethics, IRB & Informed Consent
  {
    seriesKey: "ETHICS_APPROVAL",
    documentType: "ethics_approvals",
    label: "Institutional Ethics / IRB Clearance Protocol",
    prefixTemplate: "STR-IRB-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
  {
    seriesKey: "CONSENT_FORM",
    documentType: "consent_forms",
    label: "Versioned Informed Consent Script",
    prefixTemplate: "STR-CNS-.YYYY.-",
    padLength: 5,
    resetPeriod: "YEARLY",
  },
] as const satisfies readonly NamingSeriesSeedDef[];

export type NamingSeriesKey = (typeof DEFAULT_NAMING_SERIES)[number]["seriesKey"];
export type SubmittableDocumentType =
  (typeof DEFAULT_NAMING_SERIES)[number]["documentType"];
