/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: CENTRALIZED POSTGRESQL ENUMS (`enums.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Single source of truth for all bounded categorical domains (PostgreSQL
 *   `CREATE TYPE ... AS ENUM`) across the Stratum Research Platform.
 *
 * WHY WE NEED THIS FILE:
 *   1. Database-level data integrity: Prevents typos or invalid state strings
 *      (e.g. 'publsihed' or 'CANCELED' vs 'CANCELLED') from ever entering Postgres.
 *   2. End-to-end TypeScript safety: Drizzle infers strict string-union types
 *      directly from these enums for Hono validators, services, and frontend RPC.
 *   3. Circular-import prevention: Keeping all enums in a leaf module ensures
 *      any domain schema can reference shared enums (e.g. `docStatusEnum`,
 *      `paymentStatusEnum`) without creating import cycles.
 *
 * MAINTENANCE RULE FOR DEVELOPERS:
 *   - Adding a new value to an existing enum is safe and non-breaking in Postgres.
 *   - Renaming or removing an enum value requires an explicit SQL migration.
 * ============================================================================
 */

import { pgEnum } from "drizzle-orm/pg-core";

// ============================================================================
// FRAPPE-STYLE DOCUMENT LIFECYCLE & NAMING SERIES ENUMS
// ============================================================================

/**
 * Standard institutional document lifecycle modeled after Frappe/ERPNext:
 *   - DRAFT     (0): Editable working document; can be safely modified or soft-deleted.
 *   - SUBMITTED (1): Formally committed/immutable record; cannot be deleted directly.
 *   - CANCELLED (2): Voided/reversed record; may be amended into a new Draft revision (`amended_from_id`).
 */
export const docStatusEnum = pgEnum("doc_status", [
  "DRAFT",
  "SUBMITTED",
  "CANCELLED",
]);

/**
 * Controls when a Naming Series sequence counter resets back to 1.
 *   - NEVER:   Continuous sequence (e.g. STR-RPT-00001, STR-RPT-00002...)
 *   - YEARLY:  Resets every calendar year (e.g. STR-INV-2026-00001 -> STR-INV-2027-00001)
 *   - MONTHLY: Resets every calendar month (e.g. STR-ORD-202604-00001)
 */
export const seriesResetPeriodEnum = pgEnum("series_reset_period", [
  "NEVER",
  "YEARLY",
  "MONTHLY",
]);

// ============================================================================
// CORE / AUTH / RBAC ENUMS
// ============================================================================

/** High-level platform staff role stored on `users` for fast bootstrap checks. */
export const systemRoleEnum = pgEnum("system_role", [
  "SUPER_ADMIN",
  "PLATFORM_OPERATOR",
  "RESEARCH_DIRECTOR",
  "EDITORIAL_DIRECTOR",
  "MARKETPLACE_ADMIN",
  "USER",
]);

/** Account lifecycle state for Better Auth users. */
export const userStatusEnum = pgEnum("user_status", [
  "ACTIVE",
  "SUSPENDED",
  "PENDING",
  "DEACTIVATED",
]);

/** Commercial subscription tier of a tenant organization. */
export const orgTierEnum = pgEnum("org_tier", [
  "ENTERPRISE",
  "GROWTH",
  "STARTUP",
  "RESEARCH_PARTNER",
  "PUBLIC_INSTITUTION",
]);

/** Operational status of a tenant organization. */
export const orgStatusEnum = pgEnum("org_status", [
  "ACTIVE",
  "TRIAL",
  "SUSPENDED",
  "ARCHIVED",
]);

/** Better Auth organization invitation status (lowercase per Better Auth spec). */
export const invitationStatusEnum = pgEnum("invitation_status", [
  "pending",
  "accepted",
  "rejected",
  "canceled",
  "expired",
]);

/** Boundary at which an RBAC role operates. */
export const rbacScopeEnum = pgEnum("rbac_scope", [
  "PLATFORM",
  "ORGANIZATION",
  "PROJECT",
  "DEAL_ROOM",
  "VENDOR_STORE",
]);

/** Override precedence rule in `permission_overrides` (DENY always beats ALLOW). */
export const overrideEffectEnum = pgEnum("override_effect", ["ALLOW", "DENY"]);

// ============================================================================
// GEOGRAPHY & TRADE CORRIDORS ENUMS
// ============================================================================

/** Administrative classification for subnational territories. */
export const regionTypeEnum = pgEnum("region_type", [
  "STATE",
  "PROVINCE",
  "COUNTY",
  "DISTRICT",
  "MUNICIPALITY",
  "METRO_ZONE",
]);

/** Geographic reach of a Stratum trade/research corridor. */
export const corridorScopeEnum = pgEnum("corridor_scope", [
  "REGIONAL",
  "BILATERAL",
  "PAN_AFRICAN",
  "GLOBAL",
]);

// ============================================================================
// RESEARCH, PANELS & POLLS ENUMS
// ============================================================================

/** Recruitment channel / composition of a research respondent panel. */
export const panelTypeEnum = pgEnum("panel_type", [
  "CONSUMER_ONLINE",
  "B2B_EXPERT",
  "FIELD_OFFLINE",
  "SYNTHETIC_TWIN",
  "RETAIL_MERCHANT",
]);

export const panelStatusEnum = pgEnum("panel_status", [
  "ACTIVE",
  "PAUSED",
  "ARCHIVED",
]);

export const genderEnum = pgEnum("gender", [
  "MALE",
  "FEMALE",
  "OTHER",
  "PREFER_NOT_TO_SAY",
]);

/** Critical demographic stratification axis for emerging-market sampling. */
export const settlementTypeEnum = pgEnum("settlement_type", [
  "URBAN",
  "PERI_URBAN",
  "RURAL",
]);

/** Identity assurance level of a human panelist (prevents survey bots/farms). */
export const verificationLevelEnum = pgEnum("verification_level", [
  "UNVERIFIED",
  "PHONE_VERIFIED",
  "NATIONAL_ID_VERIFIED",
  "BIOMETRIC_VERIFIED",
]);

/** Primary empirical methodology employed by a Research Project. */
export const researchMethodologyEnum = pgEnum("research_methodology", [
  "QUANT_SURVEY",
  "QUAL_IDI",
  "FOCUS_GROUP",
  "PRODUCT_TEST",
  "SENSORY_TEST",
  "RETAIL_CENSUS",
  "HYBRID_SYNTHETIC",
]);

/** Operational execution phase of a Research Project (orthogonal to `docStatus`). */
export const projectStatusEnum = pgEnum("project_status", [
  "DRAFT",
  "SCOPING",
  "ACTIVE",
  "FIELDWORK_COMPLETE",
  "ANALYZING",
  "COMPLETED",
  "ARCHIVED",
]);

/** Supported instrument question widgets for both online and offline CAPI surveys. */
export const questionTypeEnum = pgEnum("question_type", [
  "SINGLE_CHOICE",
  "MULTIPLE_CHOICE",
  "LIKERT_SCALE",
  "NPS",
  "RANKING",
  "MATRIX",
  "NUMERIC",
  "OPEN_TEXT",
  "AUDIO_PROMPT",
  "VIDEO_PROMPT",
  "IMAGE_CAPTURE",
  "GPS_PIN",
]);

/** Terminal or in-flight disposition of an individual survey session. */
export const completionStatusEnum = pgEnum("completion_status", [
  "STARTED",
  "COMPLETED",
  "SCREENED_OUT",
  "QUOTA_FULL",
  "QUALITY_REJECTED",
  "ABANDONED",
]);

export const sentimentLabelEnum = pgEnum("sentiment_label", [
  "POSITIVE",
  "NEUTRAL",
  "NEGATIVE",
  "MIXED",
]);

/** Types of qualitative & evidentiary field media stored in Supabase Storage. */
export const mediaTypeEnum = pgEnum("media_type", [
  "AUDIO_INTERVIEW",
  "VIDEO_FOCUS_GROUP",
  "SHELF_PHOTO",
  "CONSENT_RECORDING",
  "RECEIPT_SCAN",
  "DOCUMENT_SCAN",
]);

export const surveyInvitationStatusEnum = pgEnum("survey_invitation_status", [
  "SENT",
  "OPENED",
  "STARTED",
  "COMPLETED",
  "EXPIRED",
  "DECLINED",
]);

export const qualitativeSessionTypeEnum = pgEnum("qualitative_session_type", [
  "FOCUS_GROUP",
  "IN_DEPTH_INTERVIEW",
  "SENSORY_BOOTH",
  "ETHNOGRAPHY_VISIT",
  "MYSTERY_SHOP",
]);

/** Ledger event types for respondent point accrual and mobile-money redemptions. */
export const rewardTxTypeEnum = pgEnum("reward_tx_type", [
  "EARN_SURVEY",
  "EARN_POLL",
  "EARN_REFERRAL",
  "EARN_QUALITATIVE",
  "REDEEM_MPESA",
  "REDEEM_AIRTIME",
  "REDEEM_VOUCHER",
  "REDEEM_BANK",
  "ADJUSTMENT",
  "REVERSAL",
]);

export const pollTypeEnum = pgEnum("poll_type", [
  "SINGLE_CHOICE",
  "MULTIPLE_CHOICE",
  "RANKED",
  "RATING_SCALE",
  "YES_NO",
]);

export const pollVisibilityEnum = pgEnum("poll_visibility", [
  "PUBLIC",
  "EMBEDDABLE",
  "REGISTERED_ONLY",
  "ORGANIZATION_ONLY",
  "PANEL_ONLY",
]);

export const pollStatusEnum = pgEnum("poll_status", [
  "DRAFT",
  "SCHEDULED",
  "LIVE",
  "CLOSED",
  "ARCHIVED",
]);

export const voteChannelEnum = pgEnum("vote_channel", [
  "WEB",
  "EMBED",
  "WHATSAPP",
  "SMS",
  "FIELD_APP",
  "API",
]);

// ============================================================================
// INTELLIGENCE GRAPH & INTERMEDIATION ENUMS
// ============================================================================

export const graphEntityTypeEnum = pgEnum("graph_entity_type", [
  "CONSUMER_SEGMENT",
  "BEHAVIOR",
  "MOTIVATION",
  "BRAND",
  "COMPETITOR",
  "PRODUCT_FORMULATION",
  "PACKAGING",
  "DISTRIBUTOR",
  "REGULATION",
  "OPPORTUNITY",
  "RETAIL_CHANNEL",
  "MACRO_INDICATOR",
]);

export const graphRelationshipTypeEnum = pgEnum("graph_relationship_type", [
  "BUYS",
  "PREFERS",
  "INFLUENCES",
  "COMPETES_WITH",
  "DISTRIBUTES",
  "REGULATES",
  "DRIVES_OPPORTUNITY",
  "SUBSTITUTES",
  "CORRELATES_WITH",
]);

export const marketSignalTypeEnum = pgEnum("market_signal_type", [
  "LIVE_COMMERCE",
  "PRICING_SHIFT",
  "CONSUMER_SENTIMENT",
  "SUPPLY_CHAIN",
  "REGULATORY_CHANGE",
  "FX_VOLATILITY",
  "STOCKOUT_ALERT",
]);

export const insightCategoryEnum = pgEnum("insight_category", [
  "MARKET_ENTRY",
  "CONSUMER_TREND",
  "COMPETITIVE_LANDSCAPE",
  "DISTRIBUTION",
  "PRICING_ELASTICITY",
  "REGULATORY_RISK",
]);

export const dealStageEnum = pgEnum("deal_stage", [
  "DISCOVERY",
  "MATCHMAKING",
  "DEAL_ROOM_OPEN",
  "DUE_DILIGENCE",
  "TERM_SHEET",
  "CLOSED_WON",
  "CLOSED_LOST",
  "ARCHIVED",
]);

export const distributorVerificationEnum = pgEnum("distributor_verification", [
  "UNVERIFIED",
  "PENDING_AUDIT",
  "AUDITED",
  "PREMIUM_VERIFIED",
  "SUSPENDED",
]);

export const matchStatusEnum = pgEnum("match_status", [
  "AI_SUGGESTED",
  "INTRO_REQUESTED",
  "ACCEPTED",
  "DECLINED",
  "EXPIRED",
]);

export const dealRoomStatusEnum = pgEnum("deal_room_status", [
  "NDA_PENDING",
  "DUE_DILIGENCE",
  "COMMERCIAL_NEGOTIATION",
  "EXECUTED",
  "CLOSED",
]);

export const dealRoomRoleEnum = pgEnum("deal_room_role", [
  "ROOM_ADMIN",
  "STRATUM_BROKER",
  "LEGAL_COUNSEL",
  "COMMERCIAL_LEAD",
  "AUDITOR",
  "VIEWER",
]);

export const dealDocCategoryEnum = pgEnum("deal_doc_category", [
  "MUTUAL_NDA",
  "FINANCIALS",
  "REGULATORY_APPROVAL",
  "FACTORY_AUDIT",
  "DISTRIBUTION_AGREEMENT",
  "ESCROW_MANDATE",
  "TERM_SHEET",
  "OTHER",
]);

// ============================================================================
// FIELD FORCE ENUMS
// ============================================================================

export const kycStatusEnum = pgEnum("kyc_status", [
  "PENDING",
  "UNDER_REVIEW",
  "VERIFIED",
  "REJECTED",
]);

export const agentStatusEnum = pgEnum("agent_status", [
  "ACTIVE",
  "SUSPENDED",
  "INACTIVE",
  "ON_LEAVE",
]);

export const campaignStatusEnum = pgEnum("campaign_status", [
  "PLANNED",
  "FIELDWORK_ACTIVE",
  "PAUSED",
  "AUDIT_REVIEW",
  "COMPLETED",
  "CANCELED",
]);

export const auditStatusEnum = pgEnum("audit_status", [
  "PENDING",
  "APPROVED",
  "FLAGGED_FOR_REVIEW",
  "FRAUD_REJECTED",
]);

// ============================================================================
// EDITORIAL, BLOGS & PUBLICATIONS ENUMS
// ============================================================================

export const contentStatusEnum = pgEnum("content_status", [
  "DRAFT",
  "IN_REVIEW",
  "SCHEDULED",
  "PUBLISHED",
  "ARCHIVED",
]);

export const contentScopeEnum = pgEnum("content_scope", [
  "BLOG",
  "REPORT",
  "BRIEF",
  "ALL",
]);

export const reportClassificationEnum = pgEnum("report_classification", [
  "EXECUTIVE_STUDY",
  "PROPRIETARY_TELEMETRY",
  "EMPIRICAL_RESEARCH_DOSSIER",
  "DEAL_ROOM_DOSSIER",
  "SPECIALIZED_STUDY",
  "SENSORY_BENCHMARK",
  "SECTOR_REPORT",
  "TRADE_BRIEFING",
]);

export const reportAccessTierEnum = pgEnum("report_access_tier", [
  "FREE",
  "REGISTERED",
  "PAID_SINGLE",
  "ENTERPRISE_SUBSCRIPTION",
]);

export const commentStatusEnum = pgEnum("comment_status", [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "SPAM",
]);

export const reactionTypeEnum = pgEnum("reaction_type", [
  "LIKE",
  "BOOKMARK",
  "INSIGHTFUL",
]);

export const newsletterStatusEnum = pgEnum("newsletter_status", [
  "PENDING_CONFIRMATION",
  "SUBSCRIBED",
  "UNSUBSCRIBED",
  "BOUNCED",
]);

// ============================================================================
// MARKETPLACE, SHOP, AUCTIONS & BILLING ENUMS
// ============================================================================

export const testedProductStatusEnum = pgEnum("tested_product_status", [
  "IN_TESTING",
  "TESTING_PASSED",
  "MARKET_LISTED",
  "GRADUATED_TO_INTERMEDIATION",
  "DISCONTINUED",
]);

export const listingStatusEnum = pgEnum("listing_status", [
  "DRAFT",
  "ACTIVE",
  "OUT_OF_STOCK",
  "VALIDATION_PAUSED",
  "GRADUATED",
  "ARCHIVED",
]);

export const vendorStatusEnum = pgEnum("vendor_status", [
  "PENDING_APPROVAL",
  "ACTIVE",
  "SUSPENDED",
  "CLOSED",
]);

export const productKindEnum = pgEnum("product_kind", [
  "PHYSICAL_RETAIL",
  "B2B_WHOLESALE",
  "DIGITAL_REPORT",
  "DIGITAL_DATASET",
  "ADVISORY_SERVICE",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "DRAFT",
  "PENDING_PAYMENT",
  "CONFIRMED",
  "PROCESSING",
  "PARTIALLY_FULFILLED",
  "COMPLETED",
  "CANCELED",
  "DISPUTED",
  "REFUNDED",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "PENDING",
  "AUTHORIZED",
  "PAID",
  "PARTIALLY_REFUNDED",
  "REFUNDED",
  "FAILED",
  "CANCELED",
]);

export const fulfillmentStatusEnum = pgEnum("fulfillment_status", [
  "UNFULFILLED",
  "PROCESSING",
  "DISPATCHED",
  "IN_TRANSIT",
  "DELIVERED",
  "RETURNED",
  "DIGITAL_DELIVERED",
]);

export const auctionStatusEnum = pgEnum("auction_status", [
  "DRAFT",
  "SCHEDULED",
  "LIVE",
  "ENDED",
  "SETTLED",
  "CANCELED",
]);

export const couponTypeEnum = pgEnum("coupon_type", [
  "PERCENTAGE",
  "FIXED_AMOUNT",
  "FREE_SHIPPING",
]);

export const licenseTypeEnum = pgEnum("license_type", [
  "SINGLE_USER",
  "ORG_WIDE",
  "SEAT_LIMITED",
  "API_FEED",
]);

export const paymentProviderEnum = pgEnum("payment_provider", [
  "STRIPE",
  "MPESA",
  "PAYSTACK",
  "FLUTTERWAVE",
  "BANK_WIRE",
  "ESCROW",
  "INTERNAL_CREDITS",
]);

export const escrowStatusEnum = pgEnum("escrow_status", [
  "PENDING_FUNDING",
  "FUNDED",
  "INSPECTION_HOLD",
  "PARTIALLY_RELEASED",
  "RELEASED",
  "DISPUTED",
  "REFUNDED",
]);

export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "TRIALING",
  "ACTIVE",
  "PAST_DUE",
  "PAUSED",
  "CANCELED",
  "EXPIRED",
]);

export const billingIntervalEnum = pgEnum("billing_interval", [
  "MONTHLY",
  "QUARTERLY",
  "ANNUAL",
  "CUSTOM",
]);

export const invoiceStatusEnum = pgEnum("invoice_status", [
  "DRAFT",
  "OPEN",
  "PAID",
  "PAST_DUE",
  "VOID",
  "UNCOLLECTIBLE",
]);

// ============================================================================
// INSTITUTIONAL OPERATIONS, CRM & CAREERS ENUMS
// ============================================================================

export const inquiryObjectiveEnum = pgEnum("inquiry_objective", [
  "COMMISSION_RESEARCH",
  "REQUEST_INTELLIGENCE",
  "EXPLORE_INVESTMENT",
  "DISCUSS_MARKET_ENTRY",
  "STRATEGIC_PARTNER",
  "GENERAL_ADVISORY",
]);

export const inquiryStatusEnum = pgEnum("inquiry_status", [
  "NEW",
  "TRIAGED",
  "NDA_SENT",
  "SCOPING",
  "PROPOSAL_SENT",
  "CONVERTED",
  "CLOSED",
]);

export const employmentTypeEnum = pgEnum("employment_type", [
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "FELLOWSHIP",
  "VOLUNTEER",
  "FIELD_GIG",
]);

export const jobStatusEnum = pgEnum("job_status", [
  "DRAFT",
  "OPEN",
  "PAUSED",
  "CLOSED",
  "FILLED",
]);

export const applicationStageEnum = pgEnum("application_stage", [
  "SUBMITTED",
  "SCREENING",
  "ASSESSMENT",
  "INTERVIEW",
  "OFFER",
  "HIRED",
  "REJECTED",
  "WITHDRAWN",
]);

export const notificationChannelEnum = pgEnum("notification_channel", [
  "IN_APP",
  "EMAIL",
  "SMS",
  "WHATSAPP",
  "PUSH",
]);

// ============================================================================
// WORKFORCE, VOLUNTEERS, RESEARCH PAPER STUDIO & IN-APP MESSAGING ENUMS
// ============================================================================

/** Classification of internal portal members working inside Stratum. */
export const workerTypeEnum = pgEnum("worker_type", [
  "EMPLOYEE",
  "VOLUNTEER",
  "FELLOW",
  "CONTRACTOR",
  "INTERN",
  "FIELD_GIG",
]);

/** Current portal deployment / availability state of an employee or volunteer. */
export const availabilityStatusEnum = pgEnum("availability_status", [
  "AVAILABLE",
  "ASSIGNED",
  "ON_LEAVE",
  "SUSPENDED",
  "OFFBOARDED",
]);

/** Target audience scope for internal portal announcements & bulletins. */
export const announcementAudienceEnum = pgEnum("announcement_audience", [
  "ALL_PORTAL",
  "EMPLOYEES",
  "VOLUNTEERS",
  "FELLOWS",
  "FIELD_AGENTS",
  "DEPARTMENT",
]);

/** Editorial/academic classification of a collaborative research manuscript. */
export const paperTypeEnum = pgEnum("paper_type", [
  "WORKING_PAPER",
  "WHITEPAPER",
  "POLICY_BRIEF",
  "EMPIRICAL_STUDY",
  "METHODOLOGY_NOTE",
  "CASE_STUDY",
  "JOURNAL_ARTICLE",
]);

/** Authoring & peer-review pipeline stage inside the Research Paper Studio. */
export const paperWorkflowStageEnum = pgEnum("paper_workflow_stage", [
  "IDEATION",
  "DRAFTING",
  "INTERNAL_REVIEW",
  "PEER_REVIEW",
  "REVISION_REQUESTED",
  "APPROVED",
  "PUBLISHED",
  "RETRACTED",
]);

/** Contribution role of a portal member collaborating on a research paper. */
export const paperCollaboratorRoleEnum = pgEnum("paper_collaborator_role", [
  "LEAD_AUTHOR",
  "CO_AUTHOR",
  "DATA_ANALYST",
  "VOLUNTEER_ASSISTANT",
  "PEER_REVIEWER",
  "COPY_EDITOR",
  "SUPERVISOR",
]);

/** Formal peer-review verdict submitted on a manuscript version. */
export const reviewRecommendationEnum = pgEnum("review_recommendation", [
  "ACCEPT",
  "MINOR_REVISION",
  "MAJOR_REVISION",
  "REJECT",
]);

/** Bibliographic provenance type for citations attached to a research paper. */
export const citationSourceTypeEnum = pgEnum("citation_source_type", [
  "ACADEMIC_PAPER",
  "FIELD_DATASET",
  "SURVEY_WAVE",
  "GOVERNMENT_STATS",
  "POLICY_DOC",
  "INTERNAL_REPORT",
  "WEB_SOURCE",
]);

/** Priority levels for portal tasks and institutional announcements. */
export const priorityLevelEnum = pgEnum("priority_level", [
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
]);

/** Kanban workflow status for internal research & operational tasks. */
export const taskStatusEnum = pgEnum("task_status", [
  "TODO",
  "IN_PROGRESS",
  "IN_REVIEW",
  "BLOCKED",
  "DONE",
  "CANCELLED",
]);

/** Room/channel taxonomy for Stratum's in-app messaging system. */
export const conversationTypeEnum = pgEnum("conversation_type", [
  "DIRECT",
  "GROUP",
  "DEPARTMENT_CHANNEL",
  "PROJECT_ROOM",
  "PAPER_ROOM",
  "SUPPORT",
  "MARKETPLACE_ORDER",
]);

/** Role inside an in-app messaging channel or room. */
export const conversationRoleEnum = pgEnum("conversation_role", [
  "OWNER",
  "MODERATOR",
  "MEMBER",
]);

/** Rich payload type for in-app messages. */
export const messageTypeEnum = pgEnum("message_type", [
  "TEXT",
  "FILE",
  "SYSTEM",
  "PAPER_SHARE",
  "TASK_SHARE",
  "POLL_SHARE",
]);

/** Digest delivery cadence for per-user notification preferences. */
export const digestFrequencyEnum = pgEnum("digest_frequency", [
  "INSTANT",
  "HOURLY",
  "DAILY",
  "WEEKLY",
  "NONE",
]);

// ============================================================================
// RESEARCH ETHICS, IRB APPROVALS & INFORMED CONSENT ENUMS
// ============================================================================

/** Human-subjects ethics review risk tier (standard IRB / ESOMAR classification). */
export const ethicsRiskCategoryEnum = pgEnum("ethics_risk_category", [
  "EXEMPT",
  "MINIMAL_RISK",
  "EXPEDITED",
  "FULL_BOARD",
]);

/** Formal regulatory / IRB review board clearance status. */
export const ethicsApprovalStatusEnum = pgEnum("ethics_approval_status", [
  "PENDING_REVIEW",
  "REVISIONS_REQUIRED",
  "APPROVED",
  "EXPIRED",
  "REVOKED",
]);

/** Evidentiary mechanism used to obtain informed consent from a respondent. */
export const consentMethodEnum = pgEnum("consent_method", [
  "DIGITAL_SIGNATURE",
  "CHECKBOX_TIMESTAMP",
  "VERBAL_AUDIO",
  "WRITTEN_PAPER_SCAN",
  "SMS_OPT_IN",
  "WHATSAPP_OPT_IN",
]);

/** Current legal validity state of a respondent's informed consent record. */
export const consentStatusEnum = pgEnum("consent_status", [
  "GRANTED",
  "DECLINED",
  "WITHDRAWN",
  "EXPIRED",
]);
