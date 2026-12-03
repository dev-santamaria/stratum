/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: ENTERPRISE RESEARCH & SURVEY ENGINE (`research.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Core institutional research management platform powering client studies,
 *   stratified panels, multi-language CAPI/online surveys, blind sensory &
 *   qualitative IDI sessions, respondent reward payouts, and Pillar 2
 *   Synthetic + Human Hybrid simulations.
 *
 * WHY WE NEED THIS MODULE:
 *   - Stratum's primary institutional mandate is empirical ground-truth market
 *     research across emerging markets. Unlike generic form builders, research
 *     institutions need stratified quotas (`survey_quotas`), panelist quality
 *     scoring & KYC verification (`respondents`), immutable incentive ledgers
 *     (`respondent_reward_transactions`), vernacular audio/video qualitative
 *     sessions (`qualitative_sessions`), and AI synthetic calibration runs
 *     (`synthetic_runs`).
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS (Draft -> Submitted -> Cancelled -> Amended):
 *     * `research_projects` (Naming Series: `STR-PRJ-.YYYY.-.#####`) — locks study
 *       charter & statistical design once client-approved.
 *     * `surveys`           (Naming Series: `STR-SRV-.YYYY.-.#####`) — freezes
 *       questionnaire wording/options once fieldwork starts; revisions create
 *       an amended Draft linked via `amended_from_id`.
 *   - MASTER / OPERATIONAL / TELEMETRY TABLES (Non-Submittable):
 *     * `panels`, `respondents`, `respondent_reward_transactions`, `survey_quotas`,
 *       `survey_invitations`, `questions`, `survey_responses`, `survey_answers`,
 *       `media_attachments`, `qualitative_sessions`, `synthetic_runs`.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  integer,
  numeric,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { countries, currencies, regions } from "./geo";
import {
  completionStatusEnum,
  genderEnum,
  mediaTypeEnum,
  notificationChannelEnum,
  panelStatusEnum,
  panelTypeEnum,
  paymentStatusEnum,
  projectStatusEnum,
  qualitativeSessionTypeEnum,
  questionTypeEnum,
  researchMethodologyEnum,
  rewardTxTypeEnum,
  sentimentLabelEnum,
  settlementTypeEnum,
  surveyInvitationStatusEnum,
  verificationLevelEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Panels (`panels`)
 *
 * WHAT: Managed cohorts of real human respondents (consumer, B2B executive,
 *       informal retail merchants, or offline field panels).
 * WHY:  Allows Stratum and enterprise clients to recruit, segment, and reuse
 *       verified longitudinal cohorts instead of starting from scratch per study.
 * LIFECYCLE: Master record (non-submittable).
 */
export const panels = pgTable(
  "panels",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Null for Stratum proprietary national panels; set for client-exclusive panels. */
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    name: text("name").notNull(),
    panelType: panelTypeEnum("panel_type").notNull(),
    targetSize: integer("target_size").default(1000).notNull(),
    currentCount: integer("current_count").default(0).notNull(),
    status: panelStatusEnum("status").default("ACTIVE").notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_panels_org").on(table.organizationId),
    index("idx_panels_country").on(table.countryId),
    index("idx_panels_type").on(table.panelType),
    index("idx_panels_status").on(table.status),
  ]
);

/**
 * Respondents (`respondents`)
 *
 * WHAT: Pseudonymized panelist profiles capturing demographic stratification
 *       variables, identity verification tier, and reward point balance.
 * WHY:  Separates research demographics from PII in `users` (`anonymousIdentifier`)
 *       to satisfy double-blind statistical governance and KDPA/NDPR privacy.
 * LIFECYCLE: Master record (non-submittable).
 */
export const respondents = pgTable(
  "respondents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    panelId: uuid("panel_id").references(() => panels.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    regionId: uuid("region_id").references(() => regions.id, {
      onDelete: "set null",
    }),
    /** Optional link to an authenticated user account for self-service portal & payouts. */
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    /** Double-blind research ID exported in client microdata instead of email/name. */
    anonymousIdentifier: varchar("anonymous_identifier", { length: 64 })
      .unique()
      .notNull(),
    gender: genderEnum("gender"),
    ageGroup: text("age_group"), // '18-24', '25-34', '35-44', '45-54', '55+'
    incomeQuintile: text("income_quintile"), // 'Q1_LOW' .. 'Q5_HIGH'
    educationLevel: text("education_level"),
    settlementType: settlementTypeEnum("settlement_type").default("URBAN").notNull(),
    primaryLanguage: varchar("primary_language", { length: 10 }).default("en"),
    verificationLevel: verificationLevelEnum("verification_level")
      .default("UNVERIFIED")
      .notNull(),
    /** Cached balance reconciled against `respondent_reward_transactions`. */
    rewardPointsBalance: integer("reward_points_balance").default(0).notNull(),
    /** Reliability rating (0.00 - 1.00) computed from anti-speeder & consistency audits. */
    qualityScore: numeric("quality_score", { precision: 4, scale: 2 }).default("1.00"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_respondents_panel").on(table.panelId),
    index("idx_respondents_country").on(table.countryId),
    index("idx_respondents_region").on(table.regionId),
    index("idx_respondents_user").on(table.userId),
    index("idx_respondents_age_gender").on(table.ageGroup, table.gender),
    index("idx_respondents_verification").on(table.verificationLevel),
  ]
);

/**
 * Respondent Reward Transactions (`respondent_reward_transactions`)
 *
 * WHAT: Append-only financial & points ledger for every incentive earned or redeemed.
 * WHY:  Prevents silent point tampering and provides full reconciliation for
 *       M-Pesa B2C disbursements, airtime top-ups, and retail voucher payouts.
 * LIFECYCLE: Immutable ledger (append-only; corrections use REVERSAL / ADJUSTMENT rows).
 */
export const respondentRewardTransactions = pgTable(
  "respondent_reward_transactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    respondentId: uuid("respondent_id")
      .references(() => respondents.id, { onDelete: "cascade" })
      .notNull(),
    txType: rewardTxTypeEnum("tx_type").notNull(),
    /** Positive for earnings, negative for redemptions/reversals. */
    pointsDelta: integer("points_delta").notNull(),
    cashAmount: numeric("cash_amount", { precision: 12, scale: 2 }),
    currencyCode: varchar("currency_code", { length: 3 }).references(
      () => currencies.code
    ),
    /** External payout reference (e.g. M-Pesa B2C ConversationID). */
    externalReference: text("external_reference"),
    referenceEntityType: text("reference_entity_type"), // 'survey_response', 'poll_vote', 'qualitative_session'
    referenceEntityId: text("reference_entity_id"),
    payoutStatus: paymentStatusEnum("payout_status").default("PAID").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_reward_tx_respondent").on(table.respondentId),
    index("idx_reward_tx_currency").on(table.currencyCode),
    index("idx_reward_tx_type").on(table.txType),
    index("idx_reward_tx_created").on(table.createdAt),
  ]
);

/**
 * Research Projects (`research_projects`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Top-level institutional research charter commissioned by a client or
 *       conducted as a syndicated Stratum study.
 * WHY:  Groups surveys, qualitative booths, field campaigns, synthetic runs,
 *       and resulting research reports under a single scoped governance unit.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `RESEARCH_PROJECT` -> `STR-PRJ-.YYYY.-.#####` (stored in `docCode`).
 */
export const researchProjects = pgTable(
  "research_projects",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-PRJ-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),
    methodology: researchMethodologyEnum("methodology").notNull(),
    targetCountryIds: jsonb("target_country_ids").$type<string[]>().default([]).notNull(),
    /** Operational execution phase (SCOPING, ACTIVE, ANALYZING, COMPLETED). */
    status: projectStatusEnum("status").default("DRAFT").notNull(),
    confidenceIntervalPct: numeric("confidence_interval_pct", {
      precision: 4,
      scale: 2,
    }).default("95.00"),
    marginOfErrorPct: numeric("margin_of_error_pct", { precision: 4, scale: 2 }),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    createdById: text("created_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    /** Self-FK linking an amended Draft project back to its cancelled predecessor. */
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => researchProjects.id,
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
    index("idx_projects_org").on(table.organizationId),
    uniqueIndex("idx_projects_org_slug").on(table.organizationId, table.slug),
    index("idx_projects_status").on(table.status),
    index("idx_projects_created_by").on(table.createdById),
    ...submittableLifecycleIndexes("projects", table),
  ]
);

/**
 * Surveys (`surveys`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Versioned, multi-language quantitative/CAPI questionnaire instrument.
 * WHY:  Once a survey is Submitted and live in the field, changing question
 *       wording invalidates statistical comparability. Submitting locks the
 *       instrument; protocol updates require cancelling/amending into v2.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `SURVEY` -> `STR-SRV-.YYYY.-.#####` (stored in `docCode`).
 */
export const surveys = pgTable(
  "surveys",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-SRV-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    title: text("title").notNull(),
    description: text("description"),
    version: integer("version").default(1).notNull(),
    estimatedMinutes: integer("estimated_minutes").default(10).notNull(),
    /** Reward points automatically credited on verified completion. */
    rewardPoints: integer("reward_points").default(0).notNull(),
    languages: jsonb("languages").$type<string[]>().default(["en"]).notNull(),
    defaultLanguage: varchar("default_language", { length: 10 }).default("en").notNull(),
    isPublished: boolean("is_published").default(false).notNull(),
    quotaTarget: integer("quota_target").default(500).notNull(),
    responseCount: integer("response_count").default(0).notNull(),
    opensAt: timestamp("opens_at", { withTimezone: true }),
    closesAt: timestamp("closes_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    /** Self-FK linking a revised survey instrument back to the cancelled prior version. */
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => surveys.id,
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
    index("idx_surveys_project").on(table.projectId),
    index("idx_surveys_published").on(table.isPublished),
    ...submittableLifecycleIndexes("surveys", table),
  ]
);

/**
 * Survey Quotas (`survey_quotas`)
 *
 * WHAT: Demographic & geographic target cells (e.g. "Nairobi / Female / 25-34 / Urban").
 * WHY:  Guarantees representative statistical sampling (95% CI) by capping
 *       over-represented strata once `currentCount >= targetCount`.
 */
export const surveyQuotas = pgTable(
  "survey_quotas",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    surveyId: uuid("survey_id")
      .references(() => surveys.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    regionId: uuid("region_id").references(() => regions.id, {
      onDelete: "set null",
    }),
    strataLabel: text("strata_label").notNull(),
    criteria: jsonb("criteria")
      .$type<{
        gender?: string;
        ageGroup?: string;
        settlementType?: string;
        incomeQuintile?: string;
      }>()
      .default({})
      .notNull(),
    targetCount: integer("target_count").notNull(),
    currentCount: integer("current_count").default(0).notNull(),
    isClosed: boolean("is_closed").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_survey_quotas_survey").on(table.surveyId),
    index("idx_survey_quotas_country").on(table.countryId),
    index("idx_survey_quotas_region").on(table.regionId),
  ]
);

/**
 * Survey Invitations (`survey_invitations`)
 *
 * WHAT: Single-use tokenized invites dispatched to panelists via SMS, WhatsApp, or Email.
 * WHY:  Prevents duplicate submissions and tracks outreach response rates by channel.
 */
export const surveyInvitations = pgTable(
  "survey_invitations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    surveyId: uuid("survey_id")
      .references(() => surveys.id, { onDelete: "cascade" })
      .notNull(),
    respondentId: uuid("respondent_id")
      .references(() => respondents.id, { onDelete: "cascade" })
      .notNull(),
    channel: notificationChannelEnum("channel").default("SMS").notNull(),
    inviteToken: varchar("invite_token", { length: 128 }).unique().notNull(),
    status: surveyInvitationStatusEnum("status").default("SENT").notNull(),
    sentAt: timestamp("sent_at", { withTimezone: true }).defaultNow().notNull(),
    openedAt: timestamp("opened_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_survey_invites_survey").on(table.surveyId),
    index("idx_survey_invites_respondent").on(table.respondentId),
    uniqueIndex("idx_survey_invites_unique").on(table.surveyId, table.respondentId),
  ]
);

/**
 * Questions (`questions`)
 *
 * WHAT: Ordered question definitions belonging to a Survey, supporting skip logic,
 *       vernacular translations, screeners, and Intelligence Graph NLP tags.
 * WHY:  Child rows of `surveys`; decoupled from answers so question metadata
 *       and localization stay normalized.
 */
export const questions = pgTable(
  "questions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    surveyId: uuid("survey_id")
      .references(() => surveys.id, { onDelete: "cascade" })
      .notNull(),
    orderIndex: integer("order_index").notNull(),
    questionType: questionTypeEnum("question_type").notNull(),
    questionText: text("question_text").notNull(),
    /** Vernacular translations keyed by ISO-639 code (e.g. `{ sw: '...', fr: '...' }`). */
    translations: jsonb("translations")
      .$type<Record<string, string>>()
      .default({})
      .notNull(),
    options: jsonb("options")
      .$type<Array<{ id: string; label: string; value: string | number }>>()
      .default([])
      .notNull(),
    /** Branching / skip logic evaluated by the survey renderer. */
    logicRules: jsonb("logic_rules")
      .$type<Array<{ condition: string; targetQuestionId: string }>>()
      .default([])
      .notNull(),
    /** Marks eligibility screening questions that may trigger `SCREENED_OUT`. */
    isScreener: boolean("is_screener").default(false).notNull(),
    isRequired: boolean("is_required").default(true).notNull(),
    /** Semantic tag mapping answers into `graph_nodes` (e.g. 'packaging_appeal'). */
    aiAnalysisTag: text("ai_analysis_tag"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_questions_survey").on(table.surveyId),
    index("idx_questions_order").on(table.surveyId, table.orderIndex),
  ]
);

/**
 * Survey Responses (`survey_responses`)
 *
 * WHAT: Individual respondent (or AI synthetic agent) completion session.
 * WHY:  Tracks completion time, quota assignment, anti-speeder quality score,
 *       and separates human ground-truth from synthetic runs (`isSynthetic`).
 */
export const surveyResponses = pgTable(
  "survey_responses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    surveyId: uuid("survey_id")
      .references(() => surveys.id, { onDelete: "cascade" })
      .notNull(),
    respondentId: uuid("respondent_id").references(() => respondents.id, {
      onDelete: "set null",
    }),
    quotaId: uuid("quota_id").references(() => surveyQuotas.id, {
      onDelete: "set null",
    }),
    /** True when generated by Pillar 2 synthetic twin agents rather than human respondents. */
    isSynthetic: boolean("is_synthetic").default(false).notNull(),
    languageUsed: varchar("language_used", { length: 10 }).default("en"),
    durationSeconds: integer("duration_seconds"),
    completionStatus: completionStatusEnum("completion_status")
      .default("STARTED")
      .notNull(),
    qualityScore: numeric("quality_score", { precision: 4, scale: 2 }).default("1.00"),
    startedAt: timestamp("started_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    completedAt: timestamp("completed_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_responses_survey").on(table.surveyId),
    index("idx_responses_respondent").on(table.respondentId),
    index("idx_responses_quota").on(table.quotaId),
    index("idx_responses_synthetic").on(table.isSynthetic),
    index("idx_responses_status").on(table.completionStatus),
  ]
);

/**
 * Survey Answers (`survey_answers`)
 *
 * WHAT: Atomic item-level response values plus AI-computed NLP sentiment scores.
 * WHY:  Normalized vertical answer storage allows fast SQL cross-tabulations,
 *       econometric exports, and sentiment aggregation across any question type.
 */
export const surveyAnswers = pgTable(
  "survey_answers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    responseId: uuid("response_id")
      .references(() => surveyResponses.id, { onDelete: "cascade" })
      .notNull(),
    questionId: uuid("question_id")
      .references(() => questions.id, { onDelete: "cascade" })
      .notNull(),
    selectedOptions: jsonb("selected_options").$type<string[]>().default([]).notNull(),
    textValue: text("text_value"),
    numericValue: numeric("numeric_value", { precision: 14, scale: 4 }),
    /** AI NLP polarity score from -1.00 (strongly negative) to +1.00 (strongly positive). */
    sentimentScore: numeric("sentiment_score", { precision: 4, scale: 2 }),
    sentimentLabel: sentimentLabelEnum("sentiment_label"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_answers_response").on(table.responseId),
    index("idx_answers_question").on(table.questionId),
    uniqueIndex("idx_answers_response_question").on(
      table.responseId,
      table.questionId
    ),
  ]
);

/**
 * Media Attachments (`media_attachments`)
 *
 * WHAT: Audio interviews, focus-group videos, kiosk shelf photos, and verbal
 *       consent recordings stored in private Supabase Storage buckets.
 * WHY:  Provides verifiable qualitative evidence and feeds automated vernacular
 *       speech-to-text transcription and keyword extraction pipelines.
 */
export const mediaAttachments = pgTable(
  "media_attachments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    responseId: uuid("response_id").references(() => surveyResponses.id, {
      onDelete: "set null",
    }),
    mediaType: mediaTypeEnum("media_type").notNull(),
    /** Private Supabase Storage object path (served only via short-lived signed URLs). */
    storageUrl: text("storage_url").notNull(),
    transcriptionText: text("transcription_text"),
    detectedLanguage: varchar("detected_language", { length: 10 }),
    extractedKeywords: jsonb("extracted_keywords").$type<string[]>().default([]).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_media_project").on(table.projectId),
    index("idx_media_response").on(table.responseId),
    index("idx_media_type").on(table.mediaType),
  ]
);

/**
 * Qualitative Sessions (`qualitative_sessions`)
 *
 * WHAT: Scheduled & completed vernacular IDIs, focus groups, blind sensory
 *       taste booths, and informal retail ethnographies.
 * WHY:  Stratum's sensory & qualitative division runs moderated mother-tongue
 *       sessions that do not fit tabular survey rows—this table captures their
 *       moderator, dialect, location, transcript link, and thematic synthesis.
 */
export const qualitativeSessions = pgTable(
  "qualitative_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    regionId: uuid("region_id").references(() => regions.id, {
      onDelete: "set null",
    }),
    sessionType: qualitativeSessionTypeEnum("session_type").notNull(),
    title: text("title").notNull(),
    moderatorUserId: text("moderator_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    languageCode: varchar("language_code", { length: 10 }).default("en").notNull(),
    locationLabel: text("location_label"),
    participantCount: integer("participant_count").default(1).notNull(),
    transcriptAttachmentId: uuid("transcript_attachment_id").references(
      () => mediaAttachments.id,
      { onDelete: "set null" }
    ),
    summaryNotes: text("summary_notes"),
    findingsMetadata: jsonb("findings_metadata")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    scheduledAt: timestamp("scheduled_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_qual_sessions_project").on(table.projectId),
    index("idx_qual_sessions_country").on(table.countryId),
    index("idx_qual_sessions_region").on(table.regionId),
    index("idx_qual_sessions_moderator").on(table.moderatorUserId),
    index("idx_qual_sessions_transcript").on(table.transcriptAttachmentId),
  ]
);

/**
 * Synthetic Runs (`synthetic_runs`)
 *
 * WHAT: Pillar 2 AI synthetic population simulations calibrated against human baselines.
 * WHY:  Records exact LLM model parameters, demographic priors, and correlation
 *       scores (`humanCalibrationScore`) so every AI-augmented forecast remains
 *       scientifically reproducible and auditable.
 */
export const syntheticRuns = pgTable(
  "synthetic_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    targetCountryId: uuid("target_country_id")
      .references(() => countries.id)
      .notNull(),
    simulatedSampleSize: integer("simulated_sample_size").notNull(),
    modelConfig: jsonb("model_config")
      .$type<{
        modelName: string;
        temperature: number;
        demographicPriors: Record<string, unknown>;
      }>()
      .notNull(),
    generatedOutputSummary: jsonb("generated_output_summary")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    /** Pearson/Spearman calibration score against human ground-truth (0.0000 - 1.0000). */
    humanCalibrationScore: numeric("human_calibration_score", {
      precision: 5,
      scale: 4,
    }),
    executionTimeMs: integer("execution_time_ms"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_synthetic_project").on(table.projectId),
    index("idx_synthetic_country").on(table.targetCountryId),
  ]
);
