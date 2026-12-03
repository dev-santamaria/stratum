/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: WORKFORCE, VOLUNTEERS & PORTAL HR (`workforce.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers Stratum's internal institutional portal for **employees**,
 *   **volunteers**, **field envoy fellows**, **interns**, and **gig researchers**
 *   who log into the platform via Better Auth (`users`) to collaborate on
 *   research, track volunteer hours/stipends, and receive internal broadcasts.
 *
 * WHY WE NEED THIS MODULE:
 *   - `operations.ts` handles external recruitment (`job_postings` &
 *     `job_applications`), and `field-force.ts` handles GPS fieldwork telemetry.
 *     Once an applicant is hired or accepted into a fellowship/volunteer cohort,
 *     they need a structured institutional profile (`workforce_profiles`),
 *     department placement (`departments`), verifiable volunteer/timesheet logs
 *     (`volunteer_hours_logs`) for stipends & fellowship certificates, and a
 *     targeted internal bulletin board (`announcements`).
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `volunteer_hours_logs` (Naming Series: `STR-LOG-.YYYY.-.#####`) —
 *       volunteers/fellows/contractors log hours in DRAFT, then SUBMIT for
 *       manager approval & stipend/certificate credit; errors follow Cancel -> Amend.
 *     * `announcements`        (Naming Series: `STR-ANN-.YYYY.-.#####`) —
 *       formal institutional broadcasts reviewed in DRAFT and locked on SUBMIT.
 *   - MASTER / DIRECTORY TABLES (Non-Submittable):
 *     * `departments`, `workforce_profiles` (carries Naming Series `employeeCode`
 *       `STR-EMP-.YYYY.-.#####` without submittable lock overhead).
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  numeric,
  timestamp,
  jsonb,
  uuid,
  index,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { users } from "./core";
import { countries, currencies, tradeCorridors } from "./geo";
import { jobApplications } from "./operations";
import {
  announcementAudienceEnum,
  availabilityStatusEnum,
  paymentStatusEnum,
  priorityLevelEnum,
  workerTypeEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Departments (`departments`)
 *
 * WHAT: Hierarchical institutional divisions & advisory desks (e.g. Quantitative
 *       & Econometric Modeling, Fieldwork & Ground Telemetry, Editorial Desk,
 *       B2B Intermediation, Stratum A.I.).
 * WHY:  Organizes employees, volunteers, research papers, portal tasks,
 *       announcements, and department chat channels cleanly.
 */
export const departments = pgTable(
  "departments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    parentId: uuid("parent_id").references((): AnyPgColumn => departments.id, {
      onDelete: "set null",
    }),
    /** Short canonical code (e.g. 'QUANT_ECON', 'FIELD_OPS', 'EDITORIAL', 'AI_LAB'). */
    code: varchar("code", { length: 32 }).unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    headUserId: text("head_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_departments_parent").on(table.parentId),
    index("idx_departments_head").on(table.headUserId),
    index("idx_departments_corridor").on(table.corridorId),
    index("idx_departments_active").on(table.isActive),
  ]
);

/**
 * Workforce Profiles (`workforce_profiles`)
 *
 * WHAT: Unified internal portal directory for Employees, Volunteers, Fellows,
 *       Interns, Contractors, and On-Demand Field Gig Researchers.
 * WHY:  Gives every internal contributor a single HR/portal record linked 1:1
 *       to their Better Auth login (`userId`), department, reporting manager,
 *       skills, verified volunteer hours, and originating job application.
 * NAMING SERIES: `EMPLOYEE` -> `STR-EMP-.YYYY.-.#####` (stored in `employeeCode`).
 */
export const workforceProfiles = pgTable(
  "workforce_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Institutional staff/volunteer badge code (e.g. 'STR-EMP-2026-00001'). */
    employeeCode: varchar("employee_code", { length: 64 }).unique(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .unique()
      .notNull(),
    workerType: workerTypeEnum("worker_type").default("EMPLOYEE").notNull(),
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    managerUserId: text("manager_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    jobTitle: text("job_title").notNull(),
    bio: text("bio"),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    /** Research & technical capabilities used for smart task/paper matching. */
    skills: jsonb("skills").$type<string[]>().default([]).notNull(),
    languages: jsonb("languages").$type<string[]>().default(["en"]).notNull(),
    availabilityStatus: availabilityStatusEnum("availability_status")
      .default("AVAILABLE")
      .notNull(),
    /** Cumulative approved volunteer/fellowship hours for certificates & progression. */
    volunteerHoursTotal: numeric("volunteer_hours_total", {
      precision: 8,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    stipendRateHourly: numeric("stipend_rate_hourly", {
      precision: 10,
      scale: 2,
    }),
    currencyCode: varchar("currency_code", { length: 3 }).references(
      () => currencies.code
    ),
    /** Traceability back to `/careers` hiring pipeline when converted from an applicant. */
    sourceApplicationId: uuid("source_application_id").references(
      () => jobApplications.id,
      { onDelete: "set null" }
    ),
    onboardingCompleted: boolean("onboarding_completed").default(false).notNull(),
    joinedAt: timestamp("joined_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    endedAt: timestamp("ended_at", { withTimezone: true }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_workforce_type").on(table.workerType),
    index("idx_workforce_department").on(table.departmentId),
    index("idx_workforce_manager").on(table.managerUserId),
    index("idx_workforce_country").on(table.countryId),
    index("idx_workforce_corridor").on(table.corridorId),
    index("idx_workforce_currency").on(table.currencyCode),
    index("idx_workforce_source_app").on(table.sourceApplicationId),
    index("idx_workforce_availability").on(table.availabilityStatus),
  ]
);

/**
 * Volunteer & Workforce Hours Logs (`volunteer_hours_logs`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Formal timesheets and volunteer service-hour logs submitted by
 *       volunteers, fellows, interns, and hourly contractors.
 * WHY:  Drives both verifiable Stratum Fellowship certificates (hours served)
 *       and stipend/gig payroll disbursements—requires Frappe Submittable
 *       governance so approved hours cannot be silently edited post-payout.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `VOLUNTEER_LOG` -> `STR-LOG-.YYYY.-.#####` (stored in `docCode`).
 */
export const volunteerHoursLogs = pgTable(
  "volunteer_hours_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-LOG-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    workforceProfileId: uuid("workforce_profile_id")
      .references(() => workforceProfiles.id, { onDelete: "cascade" })
      .notNull(),
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    approverUserId: text("approver_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    workDate: timestamp("work_date", { withTimezone: true }).notNull(),
    /** Logged duration in hours (> 0 enforced via DB CHECK constraint). */
    hoursLogged: numeric("hours_logged", { precision: 6, scale: 2 }).notNull(),
    activitySummary: text("activity_summary").notNull(),
    /** Optional calculated stipend payout for paid fellows/gigs. */
    stipendAmount: numeric("stipend_amount", { precision: 12, scale: 2 }),
    currencyCode: varchar("currency_code", { length: 3 }).references(
      () => currencies.code
    ),
    payoutStatus: paymentStatusEnum("payout_status").default("PENDING").notNull(),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => volunteerHoursLogs.id,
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
    index("idx_vol_logs_profile").on(table.workforceProfileId),
    index("idx_vol_logs_department").on(table.departmentId),
    index("idx_vol_logs_approver").on(table.approverUserId),
    index("idx_vol_logs_currency").on(table.currencyCode),
    index("idx_vol_logs_work_date").on(table.workDate),
    ...submittableLifecycleIndexes("vol_logs", table),
  ]
);

/**
 * Portal Announcements (`announcements`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Targeted institutional bulletins, policy memos, and fieldwork calls
 *       pinned to the internal Employee/Volunteer Portal dashboard.
 * WHY:  Allows directors to draft memos, get review, formally submit/broadcast
 *       to specific audiences (e.g. Volunteers only or a single Department), and
 *       retract/amend notices cleanly if operational details change.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `ANNOUNCEMENT` -> `STR-ANN-.YYYY.-.#####` (stored in `docCode`).
 */
export const announcements = pgTable(
  "announcements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-ANN-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    title: text("title").notNull(),
    bodyMarkdown: text("body_markdown").notNull(),
    audience: announcementAudienceEnum("audience").default("ALL_PORTAL").notNull(),
    /** Populated when `audience = 'DEPARTMENT'`. */
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    authorUserId: text("author_user_id")
      .references(() => users.id, { onDelete: "restrict" })
      .notNull(),
    priority: priorityLevelEnum("priority").default("MEDIUM").notNull(),
    isPinned: boolean("is_pinned").default(false).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => announcements.id,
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
    index("idx_announcements_department").on(table.departmentId),
    index("idx_announcements_author").on(table.authorUserId),
    index("idx_announcements_audience").on(table.audience, table.isPinned),
    ...submittableLifecycleIndexes("announcements", table),
  ]
);
