/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: AI-AUGMENTED FIELD FORCE (`field-force.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Manages Pillar 5 (Field-Force Augmentation): KYC-verified on-the-ground
 *   enumerators, GPS-geofenced retail/household fieldwork campaigns, agent
 *   quota assignments, anti-spoofing field submissions, and multi-layer AI +
 *   human quality audits.
 *
 * WHY WE NEED THIS MODULE:
 *   - 84%+ of African retail happens in informal kiosks and cash-first open
 *     markets invisible to desktop scrapers. Collecting trustworthy ground-truth
 *     data requires rigorous operational controls: verifying enumerator GPS
 *     coordinates inside geofenced polygons, detecting mock-GPS apps, capturing
 *     ambient audio proof of dialogue, and flagging speeders/straight-liners.
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `field_campaigns`      (Naming Series: `STR-CMP-.YYYY.-.#####`) — formal
 *       fieldwork deployment directive with locked geofence polygon & target quota.
 *     * `field_quality_audits` (Naming Series: `STR-AUD-.YYYY.-.#####`) — formal
 *       QA sign-off record determining whether a submission is accepted into
 *       client deliverables and eligible for enumerator payout.
 *   - OPERATIONAL TABLES (Non-Submittable):
 *     * `field_agents`, `field_campaign_assignments`, `field_submissions`.
 * ============================================================================
 */

import {
  pgTable,
  text,
  boolean,
  timestamp,
  numeric,
  integer,
  jsonb,
  uuid,
  varchar,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { users } from "./core";
import { countries, currencies } from "./geo";
import { researchProjects, surveyResponses } from "./research";
import {
  agentStatusEnum,
  auditStatusEnum,
  campaignStatusEnum,
  kycStatusEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Field Agents (`field_agents`)
 *
 * WHAT: Registered on-the-ground enumerators, field supervisors, and fellows.
 * WHY:  Tracks national-ID KYC status, historical fraud risk score, assigned
 *       territories, and mobile device metadata for CAPI sync security.
 */
export const fieldAgents = pgTable(
  "field_agents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .unique()
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    assignedRegionIds: jsonb("assigned_region_ids").$type<string[]>().default([]).notNull(),
    kycStatus: kycStatusEnum("kyc_status").default("PENDING").notNull(),
    performanceRating: numeric("performance_rating", {
      precision: 3,
      scale: 2,
    })
      .default("5.00")
      .notNull(),
    /** Rolling AI-computed fraud risk score (0.00 = clean, 1.00 = high risk). */
    fraudRiskScore: numeric("fraud_risk_score", {
      precision: 4,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    deviceInfo: jsonb("device_info")
      .$type<{ deviceId: string; os: string; appVersion: string }>()
      .default({ deviceId: "", os: "", appVersion: "" })
      .notNull(),
    status: agentStatusEnum("status").default("ACTIVE").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_field_agents_user").on(table.userId),
    index("idx_field_agents_country").on(table.countryId),
    index("idx_field_agents_status").on(table.status),
  ]
);

/**
 * Field Campaigns (`field_campaigns`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Geofenced physical data-collection deployment tied to a Research Project.
 * WHY:  Formalizes fieldwork territory boundaries (`geofencePolygon`), sampling
 *       quotas, and mobilization dates before enumerators are dispatched.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `FIELD_CAMPAIGN` -> `STR-CMP-.YYYY.-.#####` (stored in `docCode`).
 */
export const fieldCampaigns = pgTable(
  "field_campaigns",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-CMP-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    title: text("title").notNull(),
    targetQuota: integer("target_quota").notNull(),
    completedQuota: integer("completed_quota").default(0).notNull(),
    /** Ordered lat/lng vertices defining the authorized sampling territory polygon. */
    geofencePolygon: jsonb("geofence_polygon")
      .$type<Array<{ lat: number; lng: number }>>()
      .default([])
      .notNull(),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    status: campaignStatusEnum("status").default("PLANNED").notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => fieldCampaigns.id,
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
    index("idx_field_campaigns_project").on(table.projectId),
    index("idx_field_campaigns_country").on(table.countryId),
    index("idx_field_campaigns_status").on(table.status),
    ...submittableLifecycleIndexes("field_campaigns", table),
  ]
);

/**
 * Field Campaign Assignments (`field_campaign_assignments`)
 *
 * WHAT: Assigns individual enumerators to a campaign with personal quotas,
 *       reporting supervisor, and per-interview compensation rate.
 * WHY:  Automates enumerator payroll calculations and supervisor oversight queues.
 */
export const fieldCampaignAssignments = pgTable(
  "field_campaign_assignments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    fieldCampaignId: uuid("field_campaign_id")
      .references(() => fieldCampaigns.id, { onDelete: "cascade" })
      .notNull(),
    fieldAgentId: uuid("field_agent_id")
      .references(() => fieldAgents.id, { onDelete: "cascade" })
      .notNull(),
    supervisorUserId: text("supervisor_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    assignedQuota: integer("assigned_quota").default(50).notNull(),
    completedCount: integer("completed_count").default(0).notNull(),
    payoutPerSubmission: numeric("payout_per_submission", {
      precision: 10,
      scale: 2,
    }),
    currencyCode: varchar("currency_code", { length: 3 }).references(
      () => currencies.code
    ),
    isActive: boolean("is_active").default(true).notNull(),
    assignedAt: timestamp("assigned_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_field_assign_unique").on(
      table.fieldCampaignId,
      table.fieldAgentId
    ),
    index("idx_field_assign_agent").on(table.fieldAgentId),
    index("idx_field_assign_supervisor").on(table.supervisorUserId),
    index("idx_field_assign_currency").on(table.currencyCode),
  ]
);

/**
 * Field Submissions (`field_submissions`)
 *
 * WHAT: Immutable evidentiary telemetry attached to a field-collected `survey_response`.
 * WHY:  Captures GPS coordinates, accuracy, mock-GPS anti-spoofing flag, ambient
 *       audio verification clip, and device battery level to eliminate fabricated interviews.
 */
export const fieldSubmissions = pgTable(
  "field_submissions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    fieldCampaignId: uuid("field_campaign_id")
      .references(() => fieldCampaigns.id, { onDelete: "cascade" })
      .notNull(),
    fieldAgentId: uuid("field_agent_id")
      .references(() => fieldAgents.id, { onDelete: "cascade" })
      .notNull(),
    surveyResponseId: uuid("survey_response_id")
      .references(() => surveyResponses.id, { onDelete: "cascade" })
      .notNull(),
    latitude: numeric("latitude", { precision: 10, scale: 7 }).notNull(),
    longitude: numeric("longitude", { precision: 10, scale: 7 }).notNull(),
    gpsAccuracyMeters: numeric("gps_accuracy_meters", { precision: 6, scale: 2 }),
    isMockGpsDetected: boolean("is_mock_gps_detected").default(false).notNull(),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }).notNull(),
    audioVerificationUrl: text("audio_verification_url"),
    audioDurationSeconds: integer("audio_duration_seconds"),
    batteryPercentage: integer("battery_percentage"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_field_submissions_campaign").on(table.fieldCampaignId),
    index("idx_field_submissions_agent").on(table.fieldAgentId),
    index("idx_field_submissions_response").on(table.surveyResponseId),
  ]
);

/**
 * Field Quality Audits (`field_quality_audits`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Automated AI + human QA verdict on a field submission.
 * WHY:  Audits directly impact dataset validity and enumerator compensation—
 *       treating QA sign-offs as Submittable Documents guarantees that overriding
 *       an audit leaves a permanent Cancelled + Amended record.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `FIELD_AUDIT` -> `STR-AUD-.YYYY.-.#####` (stored in `docCode`).
 */
export const fieldQualityAudits = pgTable(
  "field_quality_audits",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-AUD-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    fieldSubmissionId: uuid("field_submission_id")
      .references(() => fieldSubmissions.id, { onDelete: "cascade" })
      .notNull(),
    /** Null if generated solely by Stratum's automated AI QA pipeline. */
    auditorId: text("auditor_id").references(() => users.id, {
      onDelete: "set null",
    }),
    isAutomatedAiCheck: boolean("is_automated_ai_check").default(true).notNull(),
    auditStatus: auditStatusEnum("audit_status").default("APPROVED").notNull(),
    speederFlag: boolean("speeder_flag").default(false).notNull(),
    straightLiningFlag: boolean("straight_lining_flag").default(false).notNull(),
    audioVoicePresenceFlag: boolean("audio_voice_presence_flag")
      .default(true)
      .notNull(),
    gpsGeofenceMatchFlag: boolean("gps_geofence_match_flag")
      .default(true)
      .notNull(),
    confidenceScore: numeric("confidence_score", {
      precision: 4,
      scale: 2,
    })
      .default("1.00")
      .notNull(),
    auditorNotes: text("auditor_notes"),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => fieldQualityAudits.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_quality_audits_submission").on(table.fieldSubmissionId),
    index("idx_quality_audits_auditor").on(table.auditorId),
    index("idx_quality_audits_status").on(table.auditStatus),
    ...submittableLifecycleIndexes("quality_audits", table),
  ]
);
