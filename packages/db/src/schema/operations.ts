/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: INSTITUTIONAL OPERATIONS & CRM (`operations.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Supports day-to-day institutional operations outside core research and
 *   commerce: client mandate/consultation intake (`/contact`), talent & field
 *   fellowship recruitment (`/careers`), multi-channel notifications, and
 *   enterprise webhook event delivery.
 *
 * WHY WE NEED THIS MODULE:
 *   - Client engagements begin at `/contact` with Stratum's `< 6 Hours` SLA
 *     scoping commitment; tracking `consultation_inquiries` directly in Postgres
 *     connects leads straight into `organizations` and `research_projects`.
 *   - Stratum grows its field enumerator network through fellowships, gigs, and
 *     full-time hiring (`/careers`)—`job_postings` & `job_applications` power
 *     that pipeline without third-party ATS sprawl.
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `consultation_inquiries` (Naming Series: `STR-INQ-.YYYY.-.#####` in `referenceCode`)
 *     * `job_postings`           (Naming Series: `STR-JOB-.YYYY.-.#####` in `docCode`)
 *   - OPERATIONAL TABLES (Non-Submittable):
 *     * `job_applications`, `notifications`, `webhook_endpoints`, `webhook_deliveries`.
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
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { countries, tradeCorridors } from "./geo";
import { researchProjects } from "./research";
import {
  applicationStageEnum,
  employmentTypeEnum,
  inquiryObjectiveEnum,
  inquiryStatusEnum,
  jobStatusEnum,
  notificationChannelEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Consultation & Mandate Inquiries (`consultation_inquiries`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Structured corporate mandate briefs submitted via `/contact`.
 * WHY:  Measures Nairobi Advisory Desk `< 6 Hours` SLA compliance (`slaDeadlineAt`
 *       vs `firstRespondedAt`) and tracks conversion into live Research Projects.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `INQUIRY` -> `STR-INQ-.YYYY.-.#####` (stored in `referenceCode`).
 */
export const consultationInquiries = pgTable(
  "consultation_inquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-INQ-2026-00001'). */
    referenceCode: varchar("reference_code", { length: 64 }).unique().notNull(),
    objective: inquiryObjectiveEnum("objective").notNull(),
    servicePractice: text("service_practice").notNull(),
    targetMarket: text("target_market").notNull(),
    timeframe: text("timeframe").notNull(),
    fullName: text("full_name").notNull(),
    workEmail: text("work_email").notNull(),
    phoneNumber: varchar("phone_number", { length: 30 }),
    organizationName: text("organization_name"),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    requestedReportCode: varchar("requested_report_code", { length: 32 }),
    projectBrief: text("project_brief").notNull(),
    status: inquiryStatusEnum("status").default("NEW").notNull(),
    assignedLeadUserId: text("assigned_lead_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Automatically computed as `createdAt + 6 hours` for SLA alerting. */
    slaDeadlineAt: timestamp("sla_deadline_at", { withTimezone: true }),
    firstRespondedAt: timestamp("first_responded_at", { withTimezone: true }),
    convertedOrganizationId: text("converted_organization_id").references(
      () => organizations.id,
      { onDelete: "set null" }
    ),
    convertedProjectId: uuid("converted_project_id").references(
      () => researchProjects.id,
      { onDelete: "set null" }
    ),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => consultationInquiries.id,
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
    index("idx_inquiries_status").on(table.status),
    index("idx_inquiries_objective").on(table.objective),
    index("idx_inquiries_country").on(table.countryId),
    index("idx_inquiries_assigned_lead").on(table.assignedLeadUserId),
    index("idx_inquiries_converted_org").on(table.convertedOrganizationId),
    index("idx_inquiries_converted_project").on(table.convertedProjectId),
    index("idx_inquiries_created").on(table.createdAt),
    ...submittableLifecycleIndexes("inquiries", table),
  ]
);

/**
 * Job Postings & Field Fellowships (`job_postings`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Open full-time institutional roles, volunteer cohorts, field envoy
 *       fellowships, and on-demand enumerator gigs published on `/careers`.
 * WHY:  Follows HR requisition approval (`DRAFT -> SUBMITTED` to publish,
 *       `CANCELLED` if requisition withdrawn).
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `JOB_POSTING` -> `STR-JOB-.YYYY.-.#####` (stored in `docCode`).
 */
export const jobPostings = pgTable(
  "job_postings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-JOB-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    department: text("department").notNull(),
    employmentType: employmentTypeEnum("employment_type")
      .default("FULL_TIME")
      .notNull(),
    locationLabel: text("location_label").notNull(),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    isRemote: boolean("is_remote").default(false).notNull(),
    experienceLabel: text("experience_label"),
    description: text("description").notNull(),
    responsibilities: jsonb("responsibilities")
      .$type<string[]>()
      .default([])
      .notNull(),
    requirements: jsonb("requirements").$type<string[]>().default([]).notNull(),
    compensationRange: text("compensation_range"),
    status: jobStatusEnum("status").default("OPEN").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    closesAt: timestamp("closes_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => jobPostings.id,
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
    index("idx_jobs_status").on(table.status),
    index("idx_jobs_type").on(table.employmentType),
    index("idx_jobs_country").on(table.countryId),
    index("idx_jobs_corridor").on(table.corridorId),
    ...submittableLifecycleIndexes("jobs", table),
  ]
);

/**
 * Job Applications (`job_applications`)
 *
 * WHAT: Candidate applications tied to a `job_posting` with structured hiring stages.
 * WHY:  Enables seamless promotion of hired field fellows into verified `field_agents`.
 */
export const jobApplications = pgTable(
  "job_applications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    jobPostingId: uuid("job_posting_id")
      .references(() => jobPostings.id, { onDelete: "cascade" })
      .notNull(),
    applicantUserId: text("applicant_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    fullName: text("full_name").notNull(),
    email: text("email").notNull(),
    phoneNumber: varchar("phone_number", { length: 30 }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    resumeUrl: text("resume_url"),
    coverLetter: text("cover_letter"),
    portfolioUrl: text("portfolio_url"),
    stage: applicationStageEnum("stage").default("SUBMITTED").notNull(),
    reviewerId: text("reviewer_id").references(() => users.id, {
      onDelete: "set null",
    }),
    reviewNotes: text("review_notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_job_apps_posting").on(table.jobPostingId),
    index("idx_job_apps_applicant").on(table.applicantUserId),
    index("idx_job_apps_country").on(table.countryId),
    index("idx_job_apps_reviewer").on(table.reviewerId),
    index("idx_job_apps_stage").on(table.stage),
  ]
);

/**
 * Notifications (`notifications`)
 *
 * WHAT: Multi-channel user alerts (in-app inbox, email, SMS, WhatsApp).
 * WHY:  Powers real-time notifications for NDA requests, order updates, poll
 *       closes, and SLA escalation alerts.
 */
export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    channel: notificationChannelEnum("channel").default("IN_APP").notNull(),
    type: text("type").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    actionUrl: text("action_url"),
    isRead: boolean("is_read").default(false).notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_notifications_user_unread").on(table.userId, table.isRead),
    index("idx_notifications_org").on(table.organizationId),
    index("idx_notifications_created").on(table.createdAt),
  ]
);

/**
 * Webhook Endpoints (`webhook_endpoints`)
 *
 * WHAT: Enterprise client HTTPS callback URLs subscribed to Stratum platform events.
 * WHY:  Enables event-driven integration for ERP/BI pipelines consuming live
 *       market signals, survey completions, or marketplace order events.
 */
export const webhookEndpoints = pgTable(
  "webhook_endpoints",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    url: text("url").notNull(),
    /** HMAC signing secret hash used to verify webhook signatures. */
    secretHash: text("secret_hash").notNull(),
    subscribedEvents: jsonb("subscribed_events")
      .$type<string[]>()
      .default([])
      .notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_webhooks_org").on(table.organizationId),
    index("idx_webhooks_active").on(table.isActive),
  ]
);

/**
 * Webhook Deliveries (`webhook_deliveries`)
 *
 * WHAT: Append-only HTTP delivery & retry log for outbound webhooks.
 * WHY:  Provides self-service debugging visibility into failed client endpoints.
 */
export const webhookDeliveries = pgTable(
  "webhook_deliveries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    endpointId: uuid("endpoint_id")
      .references(() => webhookEndpoints.id, { onDelete: "cascade" })
      .notNull(),
    eventType: text("event_type").notNull(),
    payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
    responseStatus: integer("response_status"),
    responseBody: text("response_body"),
    latencyMs: integer("latency_ms"),
    attemptCount: integer("attempt_count").default(1).notNull(),
    succeeded: boolean("succeeded").default(false).notNull(),
    deliveredAt: timestamp("delivered_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_webhook_deliveries_endpoint").on(table.endpointId),
    index("idx_webhook_deliveries_event").on(table.eventType),
    index("idx_webhook_deliveries_delivered").on(table.deliveredAt),
  ]
);
