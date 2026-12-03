/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: RESEARCH ETHICS, IRB & INFORMED CONSENT (`ethics.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Provides international-standard human-subjects research governance aligned
 *   with ESOMAR ICC/ESOMAR Code, institutional IRBs, national research permit
 *   bodies (Kenya NACOSTI, Nigeria NHREC, South Africa HREC), and data-privacy
 *   statutes (KDPA, NDPR, POPIA, GDPR).
 *
 * WHY WE NEED THIS MODULE:
 *   - Global funders (World Bank, UN agencies, foundations), universities, and
 *     Fortune 500 enterprises require verifiable proof of BOTH:
 *       1. Pre-fieldwork institutional ethics clearance (`ethics_approvals`)
 *          tied to every human-subject `research_project`.
 *       2. Granular, versioned Informed Consent (`consent_forms` +
 *          `consent_records`) proving the exact localized consent wording
 *          (`contentSha256`) agreed to by each respondent, including guardian
 *          consent for minors and auditable right-to-withdraw / data-erasure
 *          compliance (`withdrawnAt`, `dataErasureCompletedAt`).
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `ethics_approvals` (Naming Series: `STR-IRB-.YYYY.-.#####`) — locks
 *       approved IRB protocol terms & expiry window; renewals/modifications
 *       follow Cancel -> Amend lineage.
 *     * `consent_forms`    (Naming Series: `STR-CNS-.YYYY.-.#####`) — freezes
 *       exact localized consent script text (`contentSha256`) before fieldwork
 *       so respondents' legal consents always reference an immutable text.
 *   - EVIDENTIARY LEDGER (Non-Submittable):
 *     * `consent_records` — per-respondent legal consent & withdrawal trail.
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
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { users } from "./core";
import { countries, regulatoryJurisdictions } from "./geo";
import {
  mediaAttachments,
  researchProjects,
  respondents,
  surveys,
} from "./research";
import { fieldAgents } from "./field-force";
import {
  consentMethodEnum,
  consentStatusEnum,
  ethicsApprovalStatusEnum,
  ethicsRiskCategoryEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Ethics & IRB Approvals (`ethics_approvals`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Formal Institutional Review Board (IRB) or national research permit
 *       clearances authorizing human-subjects fieldwork for a Research Project.
 * WHY:  Field campaigns and surveys involving sensitive demographics or
 *       institutional donors cannot legally mobilize without an active,
 *       unexpired ethics permit (`expiresAt`) and anonymization plan.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `ETHICS_APPROVAL` -> `STR-IRB-.YYYY.-.#####` (stored in `docCode`).
 */
export const ethicsApprovals = pgTable(
  "ethics_approvals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-IRB-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    jurisdictionId: uuid("jurisdiction_id").references(
      () => regulatoryJurisdictions.id,
      { onDelete: "set null" }
    ),
    /** Reviewing ethics body (e.g. 'NACOSTI Kenya', 'NHREC Nigeria', 'Stratum Internal IRB'). */
    reviewBoardName: text("review_board_name").notNull(),
    /** External statutory permit / protocol reference number issued by the regulator. */
    externalPermitNumber: varchar("external_permit_number", { length: 128 }),
    riskCategory: ethicsRiskCategoryEnum("risk_category")
      .default("MINIMAL_RISK")
      .notNull(),
    approvalStatus: ethicsApprovalStatusEnum("approval_status")
      .default("PENDING_REVIEW")
      .notNull(),
    principalInvestigatorId: text("principal_investigator_id").references(
      () => users.id,
      { onDelete: "set null" }
    ),
    ethicsOfficerId: text("ethics_officer_id").references(() => users.id, {
      onDelete: "set null",
    }),
    protocolSummary: text("protocol_summary").notNull(),
    dataAnonymizationPlan: text("data_anonymization_plan"),
    /** Private Supabase Storage path to the submitted ethics protocol dossier. */
    protocolDocumentUrl: text("protocol_document_url"),
    /** Private Supabase Storage path to the signed IRB/NACOSTI clearance certificate. */
    approvalCertificateUrl: text("approval_certificate_url"),
    /** Mandatory stipulations attached to approval (e.g. data retention window, age floor). */
    conditions: jsonb("conditions").$type<string[]>().default([]).notNull(),
    approvedAt: timestamp("approved_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => ethicsApprovals.id,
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
    index("idx_ethics_approvals_project").on(table.projectId),
    index("idx_ethics_approvals_country").on(table.countryId),
    index("idx_ethics_approvals_jurisdiction").on(table.jurisdictionId),
    index("idx_ethics_approvals_pi").on(table.principalInvestigatorId),
    index("idx_ethics_approvals_officer").on(table.ethicsOfficerId),
    index("idx_ethics_approvals_status").on(table.approvalStatus),
    ...submittableLifecycleIndexes("ethics_approvals", table),
  ]
);

/**
 * Informed Consent Forms (`consent_forms`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Versioned, localized informed-consent scripts & legal disclosures
 *       presented to participants before interviews, surveys, or sensory trials.
 * WHY:  Freezing `consentBodyMarkdown` + `contentSha256` upon submission ensures
 *       auditors can prove the exact Swahili/English/French consent notice a
 *       participant agreed to on the date of fieldwork.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `CONSENT_FORM` -> `STR-CNS-.YYYY.-.#####` (stored in `docCode`).
 */
export const consentForms = pgTable(
  "consent_forms",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-CNS-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    surveyId: uuid("survey_id").references(() => surveys.id, {
      onDelete: "set null",
    }),
    ethicsApprovalId: uuid("ethics_approval_id").references(
      () => ethicsApprovals.id,
      { onDelete: "set null" }
    ),
    versionNumber: integer("version_number").default(1).notNull(),
    languageCode: varchar("language_code", { length: 10 }).default("en").notNull(),
    title: text("title").notNull(),
    consentBodyMarkdown: text("consent_body_markdown").notNull(),
    /** SHA-256 cryptographic digest of `consentBodyMarkdown` for legal non-repudiation. */
    contentSha256: varchar("content_sha256", { length: 64 }).notNull(),
    /** True for youth studies requiring parent/legal-guardian co-consent. */
    requiresGuardianConsent: boolean("requires_guardian_consent")
      .default(false)
      .notNull(),
    allowsAudioRecording: boolean("allows_audio_recording")
      .default(false)
      .notNull(),
    allowsCrossBorderTransfer: boolean("allows_cross_border_transfer")
      .default(false)
      .notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => consentForms.id,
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
    index("idx_consent_forms_project").on(table.projectId),
    index("idx_consent_forms_survey").on(table.surveyId),
    index("idx_consent_forms_ethics").on(table.ethicsApprovalId),
    uniqueIndex("idx_consent_forms_unique_ver").on(
      table.projectId,
      table.languageCode,
      table.versionNumber
    ),
    ...submittableLifecycleIndexes("consent_forms", table),
  ]
);

/**
 * Informed Consent Records (`consent_records`)
 *
 * WHAT: Per-respondent evidentiary ledger proving informed consent was obtained
 *       (via digital signature, verbal audio clip, paper scan, or SMS/WhatsApp opt-in)
 *       and tracking subsequent consent withdrawals or GDPR/KDPA right-to-erasure requests.
 * WHY:  Operationalizes statutory privacy rights without destroying aggregate
 *       audit trails—links directly to `media_attachments` (`CONSENT_RECORDING`)
 *       and `field_agents` (witnessing enumerator).
 */
export const consentRecords = pgTable(
  "consent_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    consentFormId: uuid("consent_form_id")
      .references(() => consentForms.id, { onDelete: "restrict" })
      .notNull(),
    projectId: uuid("project_id")
      .references(() => researchProjects.id, { onDelete: "cascade" })
      .notNull(),
    surveyId: uuid("survey_id").references(() => surveys.id, {
      onDelete: "set null",
    }),
    respondentId: uuid("respondent_id").references(() => respondents.id, {
      onDelete: "set null",
    }),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    /** Witnessing field enumerator when consent is collected in person. */
    fieldAgentId: uuid("field_agent_id").references(() => fieldAgents.id, {
      onDelete: "set null",
    }),
    consentMethod: consentMethodEnum("consent_method").notNull(),
    consentStatus: consentStatusEnum("consent_status").default("GRANTED").notNull(),
    /** Populated when consenting on behalf of a minor participant. */
    guardianName: text("guardian_name"),
    guardianRelationship: text("guardian_relationship"),
    /** Optional link to verbal audio recording or scanned signed paper form. */
    proofAttachmentId: uuid("proof_attachment_id").references(
      () => mediaAttachments.id,
      { onDelete: "set null" }
    ),
    ipAddressHash: text("ip_address_hash"),
    latitude: numeric("latitude", { precision: 10, scale: 7 }),
    longitude: numeric("longitude", { precision: 10, scale: 7 }),
    grantedAt: timestamp("granted_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    /** Timestamp when participant exercised their right to withdraw consent. */
    withdrawnAt: timestamp("withdrawn_at", { withTimezone: true }),
    withdrawalReason: text("withdrawal_reason"),
    /** Tracks statutory data-subject erasure SLA (KDPA / NDPR / POPIA / GDPR). */
    dataErasureRequestedAt: timestamp("data_erasure_requested_at", {
      withTimezone: true,
    }),
    dataErasureCompletedAt: timestamp("data_erasure_completed_at", {
      withTimezone: true,
    }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_consent_records_form").on(table.consentFormId),
    index("idx_consent_records_project").on(table.projectId),
    index("idx_consent_records_survey").on(table.surveyId),
    index("idx_consent_records_respondent").on(table.respondentId),
    index("idx_consent_records_user").on(table.userId),
    index("idx_consent_records_agent").on(table.fieldAgentId),
    index("idx_consent_records_proof").on(table.proofAttachmentId),
    index("idx_consent_records_status").on(table.consentStatus),
  ]
);
