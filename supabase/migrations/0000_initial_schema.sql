CREATE EXTENSION IF NOT EXISTS "pgcrypto";--> statement-breakpoint
CREATE EXTENSION IF NOT EXISTS "pg_trgm";--> statement-breakpoint
CREATE EXTENSION IF NOT EXISTS "vector";--> statement-breakpoint
CREATE TYPE "public"."agent_status" AS ENUM('ACTIVE', 'SUSPENDED', 'INACTIVE', 'ON_LEAVE');--> statement-breakpoint
CREATE TYPE "public"."announcement_audience" AS ENUM('ALL_PORTAL', 'EMPLOYEES', 'VOLUNTEERS', 'FELLOWS', 'FIELD_AGENTS', 'DEPARTMENT');--> statement-breakpoint
CREATE TYPE "public"."application_stage" AS ENUM('SUBMITTED', 'SCREENING', 'ASSESSMENT', 'INTERVIEW', 'OFFER', 'HIRED', 'REJECTED', 'WITHDRAWN');--> statement-breakpoint
CREATE TYPE "public"."auction_status" AS ENUM('DRAFT', 'SCHEDULED', 'LIVE', 'ENDED', 'SETTLED', 'CANCELED');--> statement-breakpoint
CREATE TYPE "public"."audit_status" AS ENUM('PENDING', 'APPROVED', 'FLAGGED_FOR_REVIEW', 'FRAUD_REJECTED');--> statement-breakpoint
CREATE TYPE "public"."availability_status" AS ENUM('AVAILABLE', 'ASSIGNED', 'ON_LEAVE', 'SUSPENDED', 'OFFBOARDED');--> statement-breakpoint
CREATE TYPE "public"."billing_interval" AS ENUM('MONTHLY', 'QUARTERLY', 'ANNUAL', 'CUSTOM');--> statement-breakpoint
CREATE TYPE "public"."campaign_status" AS ENUM('PLANNED', 'FIELDWORK_ACTIVE', 'PAUSED', 'AUDIT_REVIEW', 'COMPLETED', 'CANCELED');--> statement-breakpoint
CREATE TYPE "public"."citation_source_type" AS ENUM('ACADEMIC_PAPER', 'FIELD_DATASET', 'SURVEY_WAVE', 'GOVERNMENT_STATS', 'POLICY_DOC', 'INTERNAL_REPORT', 'WEB_SOURCE');--> statement-breakpoint
CREATE TYPE "public"."comment_status" AS ENUM('PENDING', 'APPROVED', 'REJECTED', 'SPAM');--> statement-breakpoint
CREATE TYPE "public"."completion_status" AS ENUM('STARTED', 'COMPLETED', 'SCREENED_OUT', 'QUOTA_FULL', 'QUALITY_REJECTED', 'ABANDONED');--> statement-breakpoint
CREATE TYPE "public"."consent_method" AS ENUM('DIGITAL_SIGNATURE', 'CHECKBOX_TIMESTAMP', 'VERBAL_AUDIO', 'WRITTEN_PAPER_SCAN', 'SMS_OPT_IN', 'WHATSAPP_OPT_IN');--> statement-breakpoint
CREATE TYPE "public"."consent_status" AS ENUM('GRANTED', 'DECLINED', 'WITHDRAWN', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "public"."content_scope" AS ENUM('BLOG', 'REPORT', 'BRIEF', 'ALL');--> statement-breakpoint
CREATE TYPE "public"."content_status" AS ENUM('DRAFT', 'IN_REVIEW', 'SCHEDULED', 'PUBLISHED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."conversation_role" AS ENUM('OWNER', 'MODERATOR', 'MEMBER');--> statement-breakpoint
CREATE TYPE "public"."conversation_type" AS ENUM('DIRECT', 'GROUP', 'DEPARTMENT_CHANNEL', 'PROJECT_ROOM', 'PAPER_ROOM', 'SUPPORT', 'MARKETPLACE_ORDER');--> statement-breakpoint
CREATE TYPE "public"."corridor_scope" AS ENUM('REGIONAL', 'BILATERAL', 'PAN_AFRICAN', 'GLOBAL');--> statement-breakpoint
CREATE TYPE "public"."coupon_type" AS ENUM('PERCENTAGE', 'FIXED_AMOUNT', 'FREE_SHIPPING');--> statement-breakpoint
CREATE TYPE "public"."deal_doc_category" AS ENUM('MUTUAL_NDA', 'FINANCIALS', 'REGULATORY_APPROVAL', 'FACTORY_AUDIT', 'DISTRIBUTION_AGREEMENT', 'ESCROW_MANDATE', 'TERM_SHEET', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."deal_room_role" AS ENUM('ROOM_ADMIN', 'STRATUM_BROKER', 'LEGAL_COUNSEL', 'COMMERCIAL_LEAD', 'AUDITOR', 'VIEWER');--> statement-breakpoint
CREATE TYPE "public"."deal_room_status" AS ENUM('NDA_PENDING', 'DUE_DILIGENCE', 'COMMERCIAL_NEGOTIATION', 'EXECUTED', 'CLOSED');--> statement-breakpoint
CREATE TYPE "public"."deal_stage" AS ENUM('DISCOVERY', 'MATCHMAKING', 'DEAL_ROOM_OPEN', 'DUE_DILIGENCE', 'TERM_SHEET', 'CLOSED_WON', 'CLOSED_LOST', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."digest_frequency" AS ENUM('INSTANT', 'HOURLY', 'DAILY', 'WEEKLY', 'NONE');--> statement-breakpoint
CREATE TYPE "public"."distributor_verification" AS ENUM('UNVERIFIED', 'PENDING_AUDIT', 'AUDITED', 'PREMIUM_VERIFIED', 'SUSPENDED');--> statement-breakpoint
CREATE TYPE "public"."doc_status" AS ENUM('DRAFT', 'SUBMITTED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."employment_type" AS ENUM('FULL_TIME', 'PART_TIME', 'CONTRACT', 'FELLOWSHIP', 'VOLUNTEER', 'FIELD_GIG');--> statement-breakpoint
CREATE TYPE "public"."escrow_status" AS ENUM('PENDING_FUNDING', 'FUNDED', 'INSPECTION_HOLD', 'PARTIALLY_RELEASED', 'RELEASED', 'DISPUTED', 'REFUNDED');--> statement-breakpoint
CREATE TYPE "public"."ethics_approval_status" AS ENUM('PENDING_REVIEW', 'REVISIONS_REQUIRED', 'APPROVED', 'EXPIRED', 'REVOKED');--> statement-breakpoint
CREATE TYPE "public"."ethics_risk_category" AS ENUM('EXEMPT', 'MINIMAL_RISK', 'EXPEDITED', 'FULL_BOARD');--> statement-breakpoint
CREATE TYPE "public"."fulfillment_status" AS ENUM('UNFULFILLED', 'PROCESSING', 'DISPATCHED', 'IN_TRANSIT', 'DELIVERED', 'RETURNED', 'DIGITAL_DELIVERED');--> statement-breakpoint
CREATE TYPE "public"."gender" AS ENUM('MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY');--> statement-breakpoint
CREATE TYPE "public"."graph_entity_type" AS ENUM('CONSUMER_SEGMENT', 'BEHAVIOR', 'MOTIVATION', 'BRAND', 'COMPETITOR', 'PRODUCT_FORMULATION', 'PACKAGING', 'DISTRIBUTOR', 'REGULATION', 'OPPORTUNITY', 'RETAIL_CHANNEL', 'MACRO_INDICATOR');--> statement-breakpoint
CREATE TYPE "public"."graph_relationship_type" AS ENUM('BUYS', 'PREFERS', 'INFLUENCES', 'COMPETES_WITH', 'DISTRIBUTES', 'REGULATES', 'DRIVES_OPPORTUNITY', 'SUBSTITUTES', 'CORRELATES_WITH');--> statement-breakpoint
CREATE TYPE "public"."inquiry_objective" AS ENUM('COMMISSION_RESEARCH', 'REQUEST_INTELLIGENCE', 'EXPLORE_INVESTMENT', 'DISCUSS_MARKET_ENTRY', 'STRATEGIC_PARTNER', 'GENERAL_ADVISORY');--> statement-breakpoint
CREATE TYPE "public"."inquiry_status" AS ENUM('NEW', 'TRIAGED', 'NDA_SENT', 'SCOPING', 'PROPOSAL_SENT', 'CONVERTED', 'CLOSED');--> statement-breakpoint
CREATE TYPE "public"."insight_category" AS ENUM('MARKET_ENTRY', 'CONSUMER_TREND', 'COMPETITIVE_LANDSCAPE', 'DISTRIBUTION', 'PRICING_ELASTICITY', 'REGULATORY_RISK');--> statement-breakpoint
CREATE TYPE "public"."invitation_status" AS ENUM('pending', 'accepted', 'rejected', 'canceled', 'expired');--> statement-breakpoint
CREATE TYPE "public"."invoice_status" AS ENUM('DRAFT', 'OPEN', 'PAID', 'PAST_DUE', 'VOID', 'UNCOLLECTIBLE');--> statement-breakpoint
CREATE TYPE "public"."job_status" AS ENUM('DRAFT', 'OPEN', 'PAUSED', 'CLOSED', 'FILLED');--> statement-breakpoint
CREATE TYPE "public"."kyc_status" AS ENUM('PENDING', 'UNDER_REVIEW', 'VERIFIED', 'REJECTED');--> statement-breakpoint
CREATE TYPE "public"."license_type" AS ENUM('SINGLE_USER', 'ORG_WIDE', 'SEAT_LIMITED', 'API_FEED');--> statement-breakpoint
CREATE TYPE "public"."listing_status" AS ENUM('DRAFT', 'ACTIVE', 'OUT_OF_STOCK', 'VALIDATION_PAUSED', 'GRADUATED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."market_signal_type" AS ENUM('LIVE_COMMERCE', 'PRICING_SHIFT', 'CONSUMER_SENTIMENT', 'SUPPLY_CHAIN', 'REGULATORY_CHANGE', 'FX_VOLATILITY', 'STOCKOUT_ALERT');--> statement-breakpoint
CREATE TYPE "public"."match_status" AS ENUM('AI_SUGGESTED', 'INTRO_REQUESTED', 'ACCEPTED', 'DECLINED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "public"."media_type" AS ENUM('AUDIO_INTERVIEW', 'VIDEO_FOCUS_GROUP', 'SHELF_PHOTO', 'CONSENT_RECORDING', 'RECEIPT_SCAN', 'DOCUMENT_SCAN');--> statement-breakpoint
CREATE TYPE "public"."message_type" AS ENUM('TEXT', 'FILE', 'SYSTEM', 'PAPER_SHARE', 'TASK_SHARE', 'POLL_SHARE');--> statement-breakpoint
CREATE TYPE "public"."newsletter_status" AS ENUM('PENDING_CONFIRMATION', 'SUBSCRIBED', 'UNSUBSCRIBED', 'BOUNCED');--> statement-breakpoint
CREATE TYPE "public"."notification_channel" AS ENUM('IN_APP', 'EMAIL', 'SMS', 'WHATSAPP', 'PUSH');--> statement-breakpoint
CREATE TYPE "public"."order_status" AS ENUM('DRAFT', 'PENDING_PAYMENT', 'CONFIRMED', 'PROCESSING', 'PARTIALLY_FULFILLED', 'COMPLETED', 'CANCELED', 'DISPUTED', 'REFUNDED');--> statement-breakpoint
CREATE TYPE "public"."org_status" AS ENUM('ACTIVE', 'TRIAL', 'SUSPENDED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."org_tier" AS ENUM('ENTERPRISE', 'GROWTH', 'STARTUP', 'RESEARCH_PARTNER', 'PUBLIC_INSTITUTION');--> statement-breakpoint
CREATE TYPE "public"."override_effect" AS ENUM('ALLOW', 'DENY');--> statement-breakpoint
CREATE TYPE "public"."panel_status" AS ENUM('ACTIVE', 'PAUSED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."panel_type" AS ENUM('CONSUMER_ONLINE', 'B2B_EXPERT', 'FIELD_OFFLINE', 'SYNTHETIC_TWIN', 'RETAIL_MERCHANT');--> statement-breakpoint
CREATE TYPE "public"."paper_collaborator_role" AS ENUM('LEAD_AUTHOR', 'CO_AUTHOR', 'DATA_ANALYST', 'VOLUNTEER_ASSISTANT', 'PEER_REVIEWER', 'COPY_EDITOR', 'SUPERVISOR');--> statement-breakpoint
CREATE TYPE "public"."paper_type" AS ENUM('WORKING_PAPER', 'WHITEPAPER', 'POLICY_BRIEF', 'EMPIRICAL_STUDY', 'METHODOLOGY_NOTE', 'CASE_STUDY', 'JOURNAL_ARTICLE');--> statement-breakpoint
CREATE TYPE "public"."paper_workflow_stage" AS ENUM('IDEATION', 'DRAFTING', 'INTERNAL_REVIEW', 'PEER_REVIEW', 'REVISION_REQUESTED', 'APPROVED', 'PUBLISHED', 'RETRACTED');--> statement-breakpoint
CREATE TYPE "public"."payment_provider" AS ENUM('STRIPE', 'MPESA', 'PAYSTACK', 'FLUTTERWAVE', 'BANK_WIRE', 'ESCROW', 'INTERNAL_CREDITS');--> statement-breakpoint
CREATE TYPE "public"."payment_status" AS ENUM('PENDING', 'AUTHORIZED', 'PAID', 'PARTIALLY_REFUNDED', 'REFUNDED', 'FAILED', 'CANCELED');--> statement-breakpoint
CREATE TYPE "public"."poll_status" AS ENUM('DRAFT', 'SCHEDULED', 'LIVE', 'CLOSED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."poll_type" AS ENUM('SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'RANKED', 'RATING_SCALE', 'YES_NO');--> statement-breakpoint
CREATE TYPE "public"."poll_visibility" AS ENUM('PUBLIC', 'EMBEDDABLE', 'REGISTERED_ONLY', 'ORGANIZATION_ONLY', 'PANEL_ONLY');--> statement-breakpoint
CREATE TYPE "public"."priority_level" AS ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT');--> statement-breakpoint
CREATE TYPE "public"."product_kind" AS ENUM('PHYSICAL_RETAIL', 'B2B_WHOLESALE', 'DIGITAL_REPORT', 'DIGITAL_DATASET', 'ADVISORY_SERVICE');--> statement-breakpoint
CREATE TYPE "public"."project_status" AS ENUM('DRAFT', 'SCOPING', 'ACTIVE', 'FIELDWORK_COMPLETE', 'ANALYZING', 'COMPLETED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "public"."qualitative_session_type" AS ENUM('FOCUS_GROUP', 'IN_DEPTH_INTERVIEW', 'SENSORY_BOOTH', 'ETHNOGRAPHY_VISIT', 'MYSTERY_SHOP');--> statement-breakpoint
CREATE TYPE "public"."question_type" AS ENUM('SINGLE_CHOICE', 'MULTIPLE_CHOICE', 'LIKERT_SCALE', 'NPS', 'RANKING', 'MATRIX', 'NUMERIC', 'OPEN_TEXT', 'AUDIO_PROMPT', 'VIDEO_PROMPT', 'IMAGE_CAPTURE', 'GPS_PIN');--> statement-breakpoint
CREATE TYPE "public"."rbac_scope" AS ENUM('PLATFORM', 'ORGANIZATION', 'PROJECT', 'DEAL_ROOM', 'VENDOR_STORE');--> statement-breakpoint
CREATE TYPE "public"."reaction_type" AS ENUM('LIKE', 'BOOKMARK', 'INSIGHTFUL');--> statement-breakpoint
CREATE TYPE "public"."region_type" AS ENUM('STATE', 'PROVINCE', 'COUNTY', 'DISTRICT', 'MUNICIPALITY', 'METRO_ZONE');--> statement-breakpoint
CREATE TYPE "public"."report_access_tier" AS ENUM('FREE', 'REGISTERED', 'PAID_SINGLE', 'ENTERPRISE_SUBSCRIPTION');--> statement-breakpoint
CREATE TYPE "public"."report_classification" AS ENUM('EXECUTIVE_STUDY', 'PROPRIETARY_TELEMETRY', 'EMPIRICAL_RESEARCH_DOSSIER', 'DEAL_ROOM_DOSSIER', 'SPECIALIZED_STUDY', 'SENSORY_BENCHMARK', 'SECTOR_REPORT', 'TRADE_BRIEFING');--> statement-breakpoint
CREATE TYPE "public"."research_methodology" AS ENUM('QUANT_SURVEY', 'QUAL_IDI', 'FOCUS_GROUP', 'PRODUCT_TEST', 'SENSORY_TEST', 'RETAIL_CENSUS', 'HYBRID_SYNTHETIC');--> statement-breakpoint
CREATE TYPE "public"."review_recommendation" AS ENUM('ACCEPT', 'MINOR_REVISION', 'MAJOR_REVISION', 'REJECT');--> statement-breakpoint
CREATE TYPE "public"."reward_tx_type" AS ENUM('EARN_SURVEY', 'EARN_POLL', 'EARN_REFERRAL', 'EARN_QUALITATIVE', 'REDEEM_MPESA', 'REDEEM_AIRTIME', 'REDEEM_VOUCHER', 'REDEEM_BANK', 'ADJUSTMENT', 'REVERSAL');--> statement-breakpoint
CREATE TYPE "public"."sentiment_label" AS ENUM('POSITIVE', 'NEUTRAL', 'NEGATIVE', 'MIXED');--> statement-breakpoint
CREATE TYPE "public"."series_reset_period" AS ENUM('NEVER', 'YEARLY', 'MONTHLY');--> statement-breakpoint
CREATE TYPE "public"."settlement_type" AS ENUM('URBAN', 'PERI_URBAN', 'RURAL');--> statement-breakpoint
CREATE TYPE "public"."subscription_status" AS ENUM('TRIALING', 'ACTIVE', 'PAST_DUE', 'PAUSED', 'CANCELED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "public"."survey_invitation_status" AS ENUM('SENT', 'OPENED', 'STARTED', 'COMPLETED', 'EXPIRED', 'DECLINED');--> statement-breakpoint
CREATE TYPE "public"."system_role" AS ENUM('SUPER_ADMIN', 'PLATFORM_OPERATOR', 'RESEARCH_DIRECTOR', 'EDITORIAL_DIRECTOR', 'MARKETPLACE_ADMIN', 'USER');--> statement-breakpoint
CREATE TYPE "public"."task_status" AS ENUM('TODO', 'IN_PROGRESS', 'IN_REVIEW', 'BLOCKED', 'DONE', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "public"."tested_product_status" AS ENUM('IN_TESTING', 'TESTING_PASSED', 'MARKET_LISTED', 'GRADUATED_TO_INTERMEDIATION', 'DISCONTINUED');--> statement-breakpoint
CREATE TYPE "public"."user_status" AS ENUM('ACTIVE', 'SUSPENDED', 'PENDING', 'DEACTIVATED');--> statement-breakpoint
CREATE TYPE "public"."vendor_status" AS ENUM('PENDING_APPROVAL', 'ACTIVE', 'SUSPENDED', 'CLOSED');--> statement-breakpoint
CREATE TYPE "public"."verification_level" AS ENUM('UNVERIFIED', 'PHONE_VERIFIED', 'NATIONAL_ID_VERIFIED', 'BIOMETRIC_VERIFIED');--> statement-breakpoint
CREATE TYPE "public"."vote_channel" AS ENUM('WEB', 'EMBED', 'WHATSAPP', 'SMS', 'FIELD_APP', 'API');--> statement-breakpoint
CREATE TYPE "public"."worker_type" AS ENUM('EMPLOYEE', 'VOLUNTEER', 'FELLOW', 'CONTRACTOR', 'INTERN', 'FIELD_GIG');--> statement-breakpoint
CREATE TABLE "countries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(3) NOT NULL,
	"iso2" varchar(2) NOT NULL,
	"name" text NOT NULL,
	"capital" text,
	"region" text NOT NULL,
	"subregion" text,
	"default_currency_code" varchar(3) NOT NULL,
	"phone_code" varchar(10),
	"economic_blocs" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"risk_rating" numeric(4, 2) DEFAULT '0.00',
	"is_active" boolean DEFAULT true NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "countries_code_unique" UNIQUE("code"),
	CONSTRAINT "countries_iso2_unique" UNIQUE("iso2")
);
--> statement-breakpoint
CREATE TABLE "currencies" (
	"code" varchar(3) PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"symbol" varchar(10) NOT NULL,
	"exchange_rate_to_usd" numeric(18, 6) DEFAULT '1.000000' NOT NULL,
	"is_base" boolean DEFAULT false NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "regions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"country_id" uuid NOT NULL,
	"name" text NOT NULL,
	"code" varchar(20),
	"type" "region_type" NOT NULL,
	"coordinates" jsonb,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "regulatory_jurisdictions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"country_id" uuid NOT NULL,
	"framework_name" text NOT NULL,
	"data_residency_mandatory" boolean DEFAULT false NOT NULL,
	"cross_border_transfer_restricted" boolean DEFAULT false NOT NULL,
	"min_consent_age" varchar(5) DEFAULT '18',
	"compliance_notes" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trade_corridor_countries" (
	"corridor_id" uuid NOT NULL,
	"country_id" uuid NOT NULL,
	"role" text DEFAULT 'MEMBER' NOT NULL,
	CONSTRAINT "trade_corridor_countries_corridor_id_country_id_pk" PRIMARY KEY("corridor_id","country_id")
);
--> statement-breakpoint
CREATE TABLE "trade_corridors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(40) NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"scope" "corridor_scope" DEFAULT 'REGIONAL' NOT NULL,
	"origin_region" text,
	"destination_region" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "trade_corridors_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "accounts" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp with time zone,
	"refresh_token_expires_at" timestamp with time zone,
	"scope" text,
	"password" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "api_keys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text NOT NULL,
	"user_id" text NOT NULL,
	"name" text NOT NULL,
	"key_prefix" varchar(12) NOT NULL,
	"key_hash" text NOT NULL,
	"permissions" jsonb DEFAULT '["intelligence:signal:read"]'::jsonb NOT NULL,
	"rate_limit_per_min" integer DEFAULT 60 NOT NULL,
	"last_used_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text,
	"actor_id" text,
	"action" text NOT NULL,
	"entity_type" text NOT NULL,
	"entity_id" text NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"changes" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invitations" (
	"id" text PRIMARY KEY NOT NULL,
	"organization_id" text NOT NULL,
	"email" text NOT NULL,
	"role" text DEFAULT 'member' NOT NULL,
	"status" "invitation_status" DEFAULT 'pending' NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"inviter_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "members" (
	"id" text PRIMARY KEY NOT NULL,
	"organization_id" text NOT NULL,
	"user_id" text NOT NULL,
	"role" text DEFAULT 'member' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "organizations" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"logo" text,
	"tier" "org_tier" DEFAULT 'GROWTH' NOT NULL,
	"industry" text,
	"headquarters_country_id" uuid,
	"billing_email" text,
	"tax_identifier" text,
	"website_url" text,
	"status" "org_status" DEFAULT 'ACTIVE' NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "organizations_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"token" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"active_organization_id" text,
	"impersonated_by" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sessions_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"phone_number" varchar(30),
	"country_id" uuid,
	"system_role" "system_role" DEFAULT 'USER' NOT NULL,
	"status" "user_status" DEFAULT 'ACTIVE' NOT NULL,
	"banned" boolean DEFAULT false NOT NULL,
	"ban_reason" text,
	"ban_expires" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verifications" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "document_status_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"document_id" uuid NOT NULL,
	"document_code" varchar(64),
	"organization_id" text,
	"action" varchar(32) NOT NULL,
	"from_status" "doc_status",
	"to_status" "doc_status" NOT NULL,
	"actor_id" text,
	"reason" text,
	"snapshot" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "naming_series" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"series_key" varchar(64) NOT NULL,
	"document_type" varchar(64) NOT NULL,
	"organization_id" text,
	"label" text NOT NULL,
	"prefix_template" varchar(64) NOT NULL,
	"pad_length" integer DEFAULT 5 NOT NULL,
	"current_sequence" integer DEFAULT 0 NOT NULL,
	"reset_period" "series_reset_period" DEFAULT 'YEARLY' NOT NULL,
	"last_reset_key" varchar(16),
	"is_default" boolean DEFAULT true NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permission_overrides" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"permission_id" uuid NOT NULL,
	"organization_id" text,
	"resource_type" text,
	"resource_id" text,
	"effect" "override_effect" NOT NULL,
	"reason" text,
	"granted_by_id" text,
	"expires_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"key" text NOT NULL,
	"domain" text NOT NULL,
	"resource" text NOT NULL,
	"action" text NOT NULL,
	"description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "permissions_key_unique" UNIQUE("key")
);
--> statement-breakpoint
CREATE TABLE "role_permissions" (
	"role_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"conditions" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "role_permissions_role_id_permission_id_pk" PRIMARY KEY("role_id","permission_id")
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"scope" "rbac_scope" DEFAULT 'ORGANIZATION' NOT NULL,
	"is_system" boolean DEFAULT false NOT NULL,
	"priority" integer DEFAULT 100 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "roles_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "user_role_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"role_id" uuid NOT NULL,
	"organization_id" text,
	"resource_type" text,
	"resource_id" text,
	"assigned_by_id" text,
	"expires_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "media_attachments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"response_id" uuid,
	"media_type" "media_type" NOT NULL,
	"storage_url" text NOT NULL,
	"transcription_text" text,
	"detected_language" varchar(10),
	"extracted_keywords" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "panels" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text,
	"country_id" uuid NOT NULL,
	"name" text NOT NULL,
	"panel_type" "panel_type" NOT NULL,
	"target_size" integer DEFAULT 1000 NOT NULL,
	"current_count" integer DEFAULT 0 NOT NULL,
	"status" "panel_status" DEFAULT 'ACTIVE' NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "qualitative_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"country_id" uuid NOT NULL,
	"region_id" uuid,
	"session_type" "qualitative_session_type" NOT NULL,
	"title" text NOT NULL,
	"moderator_user_id" text,
	"language_code" varchar(10) DEFAULT 'en' NOT NULL,
	"location_label" text,
	"participant_count" integer DEFAULT 1 NOT NULL,
	"transcript_attachment_id" uuid,
	"summary_notes" text,
	"findings_metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"scheduled_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"survey_id" uuid NOT NULL,
	"order_index" integer NOT NULL,
	"question_type" "question_type" NOT NULL,
	"question_text" text NOT NULL,
	"translations" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"options" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"logic_rules" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_screener" boolean DEFAULT false NOT NULL,
	"is_required" boolean DEFAULT true NOT NULL,
	"ai_analysis_tag" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "research_projects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"organization_id" text NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"description" text,
	"methodology" "research_methodology" NOT NULL,
	"target_country_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"status" "project_status" DEFAULT 'DRAFT' NOT NULL,
	"confidence_interval_pct" numeric(4, 2) DEFAULT '95.00',
	"margin_of_error_pct" numeric(4, 2),
	"start_date" timestamp with time zone,
	"end_date" timestamp with time zone,
	"created_by_id" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "research_projects_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "respondent_reward_transactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"respondent_id" uuid NOT NULL,
	"tx_type" "reward_tx_type" NOT NULL,
	"points_delta" integer NOT NULL,
	"cash_amount" numeric(12, 2),
	"currency_code" varchar(3),
	"external_reference" text,
	"reference_entity_type" text,
	"reference_entity_id" text,
	"payout_status" "payment_status" DEFAULT 'PAID' NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "respondents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"panel_id" uuid,
	"country_id" uuid NOT NULL,
	"region_id" uuid,
	"user_id" text,
	"anonymous_identifier" varchar(64) NOT NULL,
	"gender" "gender",
	"age_group" text,
	"income_quintile" text,
	"education_level" text,
	"settlement_type" "settlement_type" DEFAULT 'URBAN' NOT NULL,
	"primary_language" varchar(10) DEFAULT 'en',
	"verification_level" "verification_level" DEFAULT 'UNVERIFIED' NOT NULL,
	"reward_points_balance" integer DEFAULT 0 NOT NULL,
	"quality_score" numeric(4, 2) DEFAULT '1.00',
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "respondents_anonymous_identifier_unique" UNIQUE("anonymous_identifier")
);
--> statement-breakpoint
CREATE TABLE "survey_answers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"response_id" uuid NOT NULL,
	"question_id" uuid NOT NULL,
	"selected_options" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"text_value" text,
	"numeric_value" numeric(14, 4),
	"sentiment_score" numeric(4, 2),
	"sentiment_label" "sentiment_label",
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "survey_invitations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"survey_id" uuid NOT NULL,
	"respondent_id" uuid NOT NULL,
	"channel" "notification_channel" DEFAULT 'SMS' NOT NULL,
	"invite_token" varchar(128) NOT NULL,
	"status" "survey_invitation_status" DEFAULT 'SENT' NOT NULL,
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL,
	"opened_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	CONSTRAINT "survey_invitations_invite_token_unique" UNIQUE("invite_token")
);
--> statement-breakpoint
CREATE TABLE "survey_quotas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"survey_id" uuid NOT NULL,
	"country_id" uuid,
	"region_id" uuid,
	"strata_label" text NOT NULL,
	"criteria" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"target_count" integer NOT NULL,
	"current_count" integer DEFAULT 0 NOT NULL,
	"is_closed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "survey_responses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"survey_id" uuid NOT NULL,
	"respondent_id" uuid,
	"quota_id" uuid,
	"is_synthetic" boolean DEFAULT false NOT NULL,
	"language_used" varchar(10) DEFAULT 'en',
	"duration_seconds" integer,
	"completion_status" "completion_status" DEFAULT 'STARTED' NOT NULL,
	"quality_score" numeric(4, 2) DEFAULT '1.00',
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "surveys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"project_id" uuid NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"version" integer DEFAULT 1 NOT NULL,
	"estimated_minutes" integer DEFAULT 10 NOT NULL,
	"reward_points" integer DEFAULT 0 NOT NULL,
	"languages" jsonb DEFAULT '["en"]'::jsonb NOT NULL,
	"default_language" varchar(10) DEFAULT 'en' NOT NULL,
	"is_published" boolean DEFAULT false NOT NULL,
	"quota_target" integer DEFAULT 500 NOT NULL,
	"response_count" integer DEFAULT 0 NOT NULL,
	"opens_at" timestamp with time zone,
	"closes_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "surveys_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "synthetic_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" uuid NOT NULL,
	"target_country_id" uuid NOT NULL,
	"simulated_sample_size" integer NOT NULL,
	"model_config" jsonb NOT NULL,
	"generated_output_summary" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"human_calibration_score" numeric(5, 4),
	"execution_time_ms" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "poll_options" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"poll_id" uuid NOT NULL,
	"order_index" integer NOT NULL,
	"label" text NOT NULL,
	"description" text,
	"image_url" text,
	"color_hex" varchar(7),
	"vote_count" integer DEFAULT 0 NOT NULL,
	"weighted_pct" numeric(5, 2) DEFAULT '0.00' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "poll_series" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text,
	"corridor_id" uuid,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"cadence" text DEFAULT 'MONTHLY' NOT NULL,
	"is_public" boolean DEFAULT true NOT NULL,
	"created_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "poll_series_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "poll_votes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"poll_id" uuid NOT NULL,
	"option_id" uuid NOT NULL,
	"user_id" text,
	"respondent_id" uuid,
	"voter_fingerprint_hash" text,
	"ip_hash" text,
	"country_id" uuid,
	"region_id" uuid,
	"demographic_snapshot" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"weight_factor" numeric(6, 4) DEFAULT '1.0000' NOT NULL,
	"rank_position" integer,
	"rating_value" integer,
	"channel" "vote_channel" DEFAULT 'WEB' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "polls" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"series_id" uuid,
	"wave_number" integer,
	"organization_id" text,
	"author_id" text,
	"country_id" uuid,
	"corridor_id" uuid,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"question_text" text NOT NULL,
	"description" text,
	"poll_type" "poll_type" DEFAULT 'SINGLE_CHOICE' NOT NULL,
	"visibility" "poll_visibility" DEFAULT 'PUBLIC' NOT NULL,
	"status" "poll_status" DEFAULT 'DRAFT' NOT NULL,
	"allow_anonymous" boolean DEFAULT true NOT NULL,
	"require_verification" boolean DEFAULT false NOT NULL,
	"show_results_before_vote" boolean DEFAULT false NOT NULL,
	"show_live_results" boolean DEFAULT true NOT NULL,
	"max_selections" integer DEFAULT 1 NOT NULL,
	"sample_power_note" text,
	"margin_of_error_pct" numeric(4, 2),
	"total_votes" integer DEFAULT 0 NOT NULL,
	"embed_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"opens_at" timestamp with time zone,
	"closes_at" timestamp with time zone,
	"published_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "polls_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "polls_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "graph_edges" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_node_id" uuid NOT NULL,
	"target_node_id" uuid NOT NULL,
	"relationship_type" "graph_relationship_type" NOT NULL,
	"weight" numeric(8, 4) DEFAULT '1.0000' NOT NULL,
	"confidence_score" numeric(5, 4) DEFAULT '1.0000' NOT NULL,
	"evidence_sources" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "graph_nodes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"entity_type" "graph_entity_type" NOT NULL,
	"label" text NOT NULL,
	"country_id" uuid,
	"properties" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"vector_embedding_id" text,
	"embedding" vector(1536),
	"first_observed_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_observed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "market_insights" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text,
	"country_id" uuid,
	"corridor_id" uuid,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"category" "insight_category" NOT NULL,
	"key_findings" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"recommended_actions" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"associated_node_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_public" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "market_insights_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "market_signals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"country_id" uuid NOT NULL,
	"corridor_id" uuid,
	"sector" text NOT NULL,
	"signal_type" "market_signal_type" NOT NULL,
	"headline" text NOT NULL,
	"summary" text NOT NULL,
	"sentiment_score" numeric(4, 2),
	"confidence_score" numeric(4, 2) DEFAULT '0.90' NOT NULL,
	"detected_at" timestamp with time zone DEFAULT now() NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deal_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"deal_room_id" uuid NOT NULL,
	"uploader_id" text NOT NULL,
	"title" text NOT NULL,
	"category" "deal_doc_category" NOT NULL,
	"file_url" text NOT NULL,
	"file_size_bytes" integer,
	"checksum_sha256" text,
	"is_confidential" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deal_opportunities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"owner_organization_id" text NOT NULL,
	"target_country_id" uuid NOT NULL,
	"corridor_id" uuid,
	"source_insight_id" uuid,
	"title" text NOT NULL,
	"sector" text NOT NULL,
	"stage" "deal_stage" DEFAULT 'DISCOVERY' NOT NULL,
	"estimated_deal_value_usd" numeric(16, 2),
	"opportunity_details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "deal_opportunities_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "deal_room_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"deal_room_id" uuid NOT NULL,
	"sender_user_id" text,
	"body" text NOT NULL,
	"attachment_doc_id" uuid,
	"is_system_event" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deal_room_participants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"deal_room_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"organization_id" text NOT NULL,
	"role" "deal_room_role" DEFAULT 'COMMERCIAL_LEAD' NOT NULL,
	"nda_signed_at" timestamp with time zone,
	"nda_document_hash" text,
	"nda_signed_ip" text,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deal_rooms" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"deal_opportunity_id" uuid NOT NULL,
	"host_organization_id" text NOT NULL,
	"partner_organization_id" text NOT NULL,
	"room_status" "deal_room_status" DEFAULT 'NDA_PENDING' NOT NULL,
	"stratum_commission_pct" numeric(4, 2) DEFAULT '3.00' NOT NULL,
	"deal_value_usd" numeric(16, 2),
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "deal_rooms_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "distributor_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text NOT NULL,
	"country_id" uuid NOT NULL,
	"coverage_regions" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"warehouse_capacity_sq_ft" integer,
	"has_cold_chain" boolean DEFAULT false NOT NULL,
	"annual_turnover_usd" numeric(16, 2),
	"exclusive_brands_count" integer DEFAULT 0 NOT NULL,
	"verification_status" "distributor_verification" DEFAULT 'UNVERIFIED' NOT NULL,
	"compliance_certifications" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "matches" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"deal_opportunity_id" uuid NOT NULL,
	"distributor_profile_id" uuid NOT NULL,
	"match_score" numeric(5, 4) NOT NULL,
	"rationale" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"status" "match_status" DEFAULT 'AI_SUGGESTED' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "field_agents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"country_id" uuid NOT NULL,
	"assigned_region_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"kyc_status" "kyc_status" DEFAULT 'PENDING' NOT NULL,
	"performance_rating" numeric(3, 2) DEFAULT '5.00' NOT NULL,
	"fraud_risk_score" numeric(4, 2) DEFAULT '0.00' NOT NULL,
	"device_info" jsonb DEFAULT '{"deviceId":"","os":"","appVersion":""}'::jsonb NOT NULL,
	"status" "agent_status" DEFAULT 'ACTIVE' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "field_agents_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "field_campaign_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"field_campaign_id" uuid NOT NULL,
	"field_agent_id" uuid NOT NULL,
	"supervisor_user_id" text,
	"assigned_quota" integer DEFAULT 50 NOT NULL,
	"completed_count" integer DEFAULT 0 NOT NULL,
	"payout_per_submission" numeric(10, 2),
	"currency_code" varchar(3),
	"is_active" boolean DEFAULT true NOT NULL,
	"assigned_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "field_campaigns" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"project_id" uuid NOT NULL,
	"country_id" uuid NOT NULL,
	"title" text NOT NULL,
	"target_quota" integer NOT NULL,
	"completed_quota" integer DEFAULT 0 NOT NULL,
	"geofence_polygon" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"start_date" timestamp with time zone,
	"end_date" timestamp with time zone,
	"status" "campaign_status" DEFAULT 'PLANNED' NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "field_campaigns_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "field_quality_audits" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"field_submission_id" uuid NOT NULL,
	"auditor_id" text,
	"is_automated_ai_check" boolean DEFAULT true NOT NULL,
	"audit_status" "audit_status" DEFAULT 'APPROVED' NOT NULL,
	"speeder_flag" boolean DEFAULT false NOT NULL,
	"straight_lining_flag" boolean DEFAULT false NOT NULL,
	"audio_voice_presence_flag" boolean DEFAULT true NOT NULL,
	"gps_geofence_match_flag" boolean DEFAULT true NOT NULL,
	"confidence_score" numeric(4, 2) DEFAULT '1.00' NOT NULL,
	"auditor_notes" text,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "field_quality_audits_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "field_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"field_campaign_id" uuid NOT NULL,
	"field_agent_id" uuid NOT NULL,
	"survey_response_id" uuid NOT NULL,
	"latitude" numeric(10, 7) NOT NULL,
	"longitude" numeric(10, 7) NOT NULL,
	"gps_accuracy_meters" numeric(6, 2),
	"is_mock_gps_detected" boolean DEFAULT false NOT NULL,
	"started_at" timestamp with time zone NOT NULL,
	"completed_at" timestamp with time zone NOT NULL,
	"audio_verification_url" text,
	"audio_duration_seconds" integer,
	"battery_percentage" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"parent_id" uuid,
	"user_id" text,
	"guest_name" text,
	"guest_email" text,
	"body" text NOT NULL,
	"status" "comment_status" DEFAULT 'PENDING' NOT NULL,
	"moderated_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_post_tags" (
	"post_id" uuid NOT NULL,
	"tag_id" uuid NOT NULL,
	CONSTRAINT "blog_post_tags_post_id_tag_id_pk" PRIMARY KEY("post_id","tag_id")
);
--> statement-breakpoint
CREATE TABLE "blog_posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"subtitle" text,
	"summary" text NOT NULL,
	"key_takeaway" text,
	"body_markdown" text NOT NULL,
	"body_paragraphs" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"cover_image_url" text,
	"author_id" uuid NOT NULL,
	"category_id" uuid NOT NULL,
	"corridor_id" uuid,
	"country_id" uuid,
	"read_time_minutes" integer DEFAULT 5 NOT NULL,
	"status" "content_status" DEFAULT 'DRAFT' NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"seo_title" text,
	"seo_description" text,
	"view_count" integer DEFAULT 0 NOT NULL,
	"published_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "blog_posts_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "blog_posts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "blog_reactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"reaction_type" "reaction_type" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "content_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"parent_id" uuid,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"filter_code" varchar(40) NOT NULL,
	"description" text,
	"scope" "content_scope" DEFAULT 'ALL' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "content_categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "editorial_authors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text,
	"slug" text NOT NULL,
	"display_name" text NOT NULL,
	"role_title" text NOT NULL,
	"desk_location" text DEFAULT 'Nairobi HQ',
	"bio" text,
	"avatar_url" text,
	"social_links" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "editorial_authors_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "newsletter_subscribers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"user_id" text,
	"status" "newsletter_status" DEFAULT 'PENDING_CONFIRMATION' NOT NULL,
	"preferred_corridors" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"preferred_sectors" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"source_page" text,
	"verification_token" varchar(128),
	"subscribed_at" timestamp with time zone,
	"unsubscribed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "newsletter_subscribers_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "research_briefs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(64) NOT NULL,
	"slug" text NOT NULL,
	"brief_number" varchar(10) NOT NULL,
	"sector_tag" text NOT NULL,
	"service_category" text NOT NULL,
	"service_number" varchar(20),
	"cta_param" varchar(64) DEFAULT 'COMMISSION_RESEARCH',
	"title" text NOT NULL,
	"tagline" text,
	"geography" text NOT NULL,
	"geography_short" text,
	"corridor_id" uuid,
	"target_respondents" text NOT NULL,
	"sample_power" text NOT NULL,
	"sample_count" text NOT NULL,
	"confidence_interval" text NOT NULL,
	"methodology" text NOT NULL,
	"problem_framing" jsonb NOT NULL,
	"core_hypotheses" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"fieldwork_protocols" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"deliverables" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"illustrative_artifact" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"status" "content_status" DEFAULT 'PUBLISHED' NOT NULL,
	"published_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "research_briefs_code_unique" UNIQUE("code"),
	CONSTRAINT "research_briefs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "research_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(64) NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"sector" text NOT NULL,
	"category_id" uuid,
	"corridor_id" uuid,
	"country_id" uuid,
	"classification" "report_classification" DEFAULT 'EXECUTIVE_STUDY' NOT NULL,
	"published_period" varchar(32) NOT NULL,
	"sample_size_label" text NOT NULL,
	"methodology" text NOT NULL,
	"executive_summary" text NOT NULL,
	"highlights" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"page_count" integer DEFAULT 40 NOT NULL,
	"cover_image_url" text,
	"preview_file_path" text,
	"full_file_path" text,
	"access_tier" "report_access_tier" DEFAULT 'PAID_SINGLE' NOT NULL,
	"price_usd" numeric(12, 2),
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"source_project_id" uuid,
	"author_id" uuid,
	"status" "content_status" DEFAULT 'DRAFT' NOT NULL,
	"download_count" integer DEFAULT 0 NOT NULL,
	"published_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "research_reports_code_unique" UNIQUE("code"),
	CONSTRAINT "research_reports_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "tags" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "tags_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "auction_bids" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auction_id" uuid NOT NULL,
	"bidder_user_id" text NOT NULL,
	"bidder_organization_id" text,
	"bid_amount" numeric(14, 2) NOT NULL,
	"is_auto_bid" boolean DEFAULT false NOT NULL,
	"max_auto_bid_amount" numeric(14, 2),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "auctions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"product_id" uuid NOT NULL,
	"variant_id" uuid,
	"vendor_store_id" uuid NOT NULL,
	"title" text NOT NULL,
	"quantity_lot" integer DEFAULT 1 NOT NULL,
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"starting_price" numeric(14, 2) NOT NULL,
	"reserve_price" numeric(14, 2),
	"buy_now_price" numeric(14, 2),
	"min_bid_increment" numeric(12, 2) DEFAULT '10.00' NOT NULL,
	"current_highest_bid" numeric(14, 2),
	"winning_bid_id" uuid,
	"bid_count" integer DEFAULT 0 NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL,
	"status" "auction_status" DEFAULT 'DRAFT' NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "auctions_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "cart_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"cart_id" uuid NOT NULL,
	"variant_id" uuid NOT NULL,
	"quantity" integer DEFAULT 1 NOT NULL,
	"unit_price_snapshot" numeric(12, 2) NOT NULL,
	"added_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "catalog_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vendor_store_id" uuid NOT NULL,
	"category_id" uuid NOT NULL,
	"tested_product_id" uuid,
	"research_report_id" uuid,
	"origin_country_id" uuid,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"short_description" text,
	"description_markdown" text NOT NULL,
	"product_kind" "product_kind" NOT NULL,
	"brand" text,
	"images" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"specs" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"min_order_quantity" integer DEFAULT 1 NOT NULL,
	"is_auction_enabled" boolean DEFAULT false NOT NULL,
	"requires_escrow" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"rating_avg" numeric(3, 2) DEFAULT '0.00' NOT NULL,
	"review_count" integer DEFAULT 0 NOT NULL,
	"status" "listing_status" DEFAULT 'DRAFT' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "catalog_products_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "commercialization_metrics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tested_product_id" uuid NOT NULL,
	"country_id" uuid NOT NULL,
	"period" text NOT NULL,
	"units_sold" integer DEFAULT 0 NOT NULL,
	"reorder_rate_pct" numeric(5, 2) DEFAULT '0.00' NOT NULL,
	"average_rating" numeric(3, 2),
	"flywheel_signals" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "commercialization_order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"listing_id" uuid NOT NULL,
	"quantity" integer NOT NULL,
	"unit_price" numeric(12, 2) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "commercialization_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"buyer_user_id" text,
	"destination_country_id" uuid NOT NULL,
	"total_amount" numeric(12, 2) NOT NULL,
	"currency_code" varchar(3) NOT NULL,
	"payment_status" "payment_status" DEFAULT 'PENDING' NOT NULL,
	"fulfillment_status" "fulfillment_status" DEFAULT 'PROCESSING' NOT NULL,
	"is_repeat_customer" boolean DEFAULT false NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "commercialization_orders_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "coupons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(48) NOT NULL,
	"vendor_store_id" uuid,
	"coupon_type" "coupon_type" NOT NULL,
	"discount_value" numeric(12, 2) NOT NULL,
	"currency_code" varchar(3),
	"min_order_amount" numeric(12, 2),
	"max_uses" integer,
	"used_count" integer DEFAULT 0 NOT NULL,
	"starts_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "coupons_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "digital_entitlements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text,
	"organization_id" text,
	"order_item_id" uuid,
	"research_report_id" uuid,
	"catalog_product_id" uuid,
	"license_type" "license_type" DEFAULT 'SINGLE_USER' NOT NULL,
	"seat_limit" integer DEFAULT 1 NOT NULL,
	"download_count" integer DEFAULT 0 NOT NULL,
	"max_downloads" integer,
	"watermark_identifier" text,
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"revoked_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "market_listings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"tested_product_id" uuid NOT NULL,
	"target_country_id" uuid NOT NULL,
	"currency_code" varchar(3) NOT NULL,
	"unit_price" numeric(12, 2) NOT NULL,
	"inventory_available" integer DEFAULT 0 NOT NULL,
	"status" "listing_status" DEFAULT 'ACTIVE' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "marketplace_categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"parent_id" uuid,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"product_kind" "product_kind" DEFAULT 'PHYSICAL_RETAIL' NOT NULL,
	"icon_name" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "marketplace_categories_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"vendor_store_id" uuid NOT NULL,
	"product_id" uuid NOT NULL,
	"variant_id" uuid NOT NULL,
	"product_kind" "product_kind" NOT NULL,
	"title_snapshot" text NOT NULL,
	"sku_snapshot" varchar(64) NOT NULL,
	"quantity" integer NOT NULL,
	"unit_price" numeric(12, 2) NOT NULL,
	"line_total" numeric(14, 2) NOT NULL,
	"platform_fee_amount" numeric(14, 2) DEFAULT '0.00' NOT NULL,
	"vendor_net_amount" numeric(14, 2) NOT NULL,
	"fulfillment_status" "fulfillment_status" DEFAULT 'UNFULFILLED' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "order_shipments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"order_id" uuid NOT NULL,
	"vendor_store_id" uuid NOT NULL,
	"carrier_name" text NOT NULL,
	"tracking_number" text,
	"tracking_url" text,
	"iot_sensor_id" text,
	"status" "fulfillment_status" DEFAULT 'PROCESSING' NOT NULL,
	"dispatched_at" timestamp with time zone,
	"estimated_delivery_at" timestamp with time zone,
	"delivered_at" timestamp with time zone,
	"proof_of_delivery_url" text,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "order_shipments_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_number" varchar(64) NOT NULL,
	"buyer_user_id" text,
	"buyer_organization_id" text,
	"shipping_address_id" uuid,
	"coupon_id" uuid,
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"subtotal_amount" numeric(14, 2) NOT NULL,
	"discount_amount" numeric(14, 2) DEFAULT '0.00' NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0.00' NOT NULL,
	"shipping_amount" numeric(14, 2) DEFAULT '0.00' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"order_status" "order_status" DEFAULT 'PENDING_PAYMENT' NOT NULL,
	"payment_status" "payment_status" DEFAULT 'PENDING' NOT NULL,
	"fulfillment_status" "fulfillment_status" DEFAULT 'UNFULFILLED' NOT NULL,
	"requires_escrow" boolean DEFAULT false NOT NULL,
	"buyer_notes" text,
	"shipping_snapshot" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "orders_order_number_unique" UNIQUE("order_number")
);
--> statement-breakpoint
CREATE TABLE "product_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"product_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"order_item_id" uuid,
	"rating" integer NOT NULL,
	"title" text,
	"body" text,
	"is_verified_purchase" boolean DEFAULT false NOT NULL,
	"moderation_status" "comment_status" DEFAULT 'APPROVED' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_variants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"product_id" uuid NOT NULL,
	"sku" varchar(64) NOT NULL,
	"title" text NOT NULL,
	"attributes" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"unit_price" numeric(12, 2) NOT NULL,
	"compare_at_price" numeric(12, 2),
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"stock_quantity" integer DEFAULT 0 NOT NULL,
	"track_inventory" boolean DEFAULT true NOT NULL,
	"low_stock_threshold" integer DEFAULT 10 NOT NULL,
	"weight_grams" integer,
	"digital_asset_path" text,
	"is_default" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "product_variants_sku_unique" UNIQUE("sku")
);
--> statement-breakpoint
CREATE TABLE "shipping_addresses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text,
	"organization_id" text,
	"label" text DEFAULT 'Primary' NOT NULL,
	"recipient_name" text NOT NULL,
	"phone_number" varchar(30) NOT NULL,
	"address_line_1" text NOT NULL,
	"address_line_2" text,
	"city" text NOT NULL,
	"region_id" uuid,
	"country_id" uuid NOT NULL,
	"postal_code" varchar(24),
	"is_default" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "shopping_carts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text,
	"organization_id" text,
	"session_token" varchar(128),
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"expires_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "shopping_carts_session_token_unique" UNIQUE("session_token")
);
--> statement-breakpoint
CREATE TABLE "tested_products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text NOT NULL,
	"origin_country_id" uuid NOT NULL,
	"name" text NOT NULL,
	"brand" text NOT NULL,
	"category" text NOT NULL,
	"formulation_description" text,
	"packaging_type" text,
	"testing_score_summary" jsonb DEFAULT '{"overallAppeal":0,"purchaseIntentPct":0,"sensoryScore":0,"priceElasticityIndex":0}'::jsonb NOT NULL,
	"status" "tested_product_status" DEFAULT 'IN_TESTING' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vendor_stores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text NOT NULL,
	"owner_user_id" text NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"logo_url" text,
	"banner_url" text,
	"country_id" uuid NOT NULL,
	"corridor_id" uuid,
	"verification_status" "distributor_verification" DEFAULT 'UNVERIFIED' NOT NULL,
	"commission_rate_pct" numeric(5, 2) DEFAULT '7.50' NOT NULL,
	"payout_config" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"rating_avg" numeric(3, 2) DEFAULT '0.00' NOT NULL,
	"review_count" integer DEFAULT 0 NOT NULL,
	"is_stratum_official" boolean DEFAULT false NOT NULL,
	"status" "vendor_status" DEFAULT 'PENDING_APPROVAL' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	CONSTRAINT "vendor_stores_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "escrow_accounts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"order_id" uuid,
	"auction_id" uuid,
	"deal_room_id" uuid,
	"buyer_organization_id" text NOT NULL,
	"seller_organization_id" text NOT NULL,
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"total_amount" numeric(16, 2) NOT NULL,
	"funded_amount" numeric(16, 2) DEFAULT '0.00' NOT NULL,
	"released_amount" numeric(16, 2) DEFAULT '0.00' NOT NULL,
	"stratum_fee_pct" numeric(4, 2) DEFAULT '3.00' NOT NULL,
	"status" "escrow_status" DEFAULT 'PENDING_FUNDING' NOT NULL,
	"milestones" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"funded_at" timestamp with time zone,
	"released_at" timestamp with time zone,
	"dispute_notes" text,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "escrow_accounts_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"invoice_number" varchar(64) NOT NULL,
	"organization_id" text,
	"user_id" text,
	"order_id" uuid,
	"subscription_id" uuid,
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"subtotal_amount" numeric(14, 2) NOT NULL,
	"tax_amount" numeric(14, 2) DEFAULT '0.00' NOT NULL,
	"total_amount" numeric(14, 2) NOT NULL,
	"status" "invoice_status" DEFAULT 'OPEN' NOT NULL,
	"line_items" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"due_at" timestamp with time zone,
	"paid_at" timestamp with time zone,
	"pdf_storage_path" text,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "invoices_invoice_number_unique" UNIQUE("invoice_number")
);
--> statement-breakpoint
CREATE TABLE "organization_subscriptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"organization_id" text NOT NULL,
	"plan_id" uuid NOT NULL,
	"status" "subscription_status" DEFAULT 'TRIALING' NOT NULL,
	"current_period_start" timestamp with time zone NOT NULL,
	"current_period_end" timestamp with time zone NOT NULL,
	"cancel_at_period_end" boolean DEFAULT false NOT NULL,
	"external_provider" "payment_provider",
	"external_customer_id" text,
	"external_subscription_id" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "organization_subscriptions_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "organization_subscriptions_external_subscription_id_unique" UNIQUE("external_subscription_id")
);
--> statement-breakpoint
CREATE TABLE "payment_transactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"order_id" uuid,
	"subscription_id" uuid,
	"deal_room_id" uuid,
	"payer_user_id" text,
	"organization_id" text,
	"provider" "payment_provider" NOT NULL,
	"provider_reference" text NOT NULL,
	"amount" numeric(16, 2) NOT NULL,
	"currency_code" varchar(3) NOT NULL,
	"status" "payment_status" DEFAULT 'PENDING' NOT NULL,
	"payment_method_summary" text,
	"failure_reason" text,
	"raw_webhook_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"paid_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payment_transactions_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "payment_transactions_provider_reference_unique" UNIQUE("provider_reference")
);
--> statement-breakpoint
CREATE TABLE "subscription_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(48) NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"tier" "org_tier" NOT NULL,
	"billing_interval" "billing_interval" DEFAULT 'MONTHLY' NOT NULL,
	"price_amount" numeric(12, 2) NOT NULL,
	"currency_code" varchar(3) DEFAULT 'USD' NOT NULL,
	"seat_limit" integer DEFAULT 5 NOT NULL,
	"api_monthly_limit" integer DEFAULT 10000 NOT NULL,
	"report_credits_monthly" integer DEFAULT 2 NOT NULL,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "subscription_plans_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "consultation_inquiries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference_code" varchar(64) NOT NULL,
	"objective" "inquiry_objective" NOT NULL,
	"service_practice" text NOT NULL,
	"target_market" text NOT NULL,
	"timeframe" text NOT NULL,
	"full_name" text NOT NULL,
	"work_email" text NOT NULL,
	"phone_number" varchar(30),
	"organization_name" text,
	"country_id" uuid,
	"requested_report_code" varchar(32),
	"project_brief" text NOT NULL,
	"status" "inquiry_status" DEFAULT 'NEW' NOT NULL,
	"assigned_lead_user_id" text,
	"sla_deadline_at" timestamp with time zone,
	"first_responded_at" timestamp with time zone,
	"converted_organization_id" text,
	"converted_project_id" uuid,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consultation_inquiries_reference_code_unique" UNIQUE("reference_code")
);
--> statement-breakpoint
CREATE TABLE "job_applications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"job_posting_id" uuid NOT NULL,
	"applicant_user_id" text,
	"full_name" text NOT NULL,
	"email" text NOT NULL,
	"phone_number" varchar(30),
	"country_id" uuid,
	"resume_url" text,
	"cover_letter" text,
	"portfolio_url" text,
	"stage" "application_stage" DEFAULT 'SUBMITTED' NOT NULL,
	"reviewer_id" text,
	"review_notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "job_postings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"department" text NOT NULL,
	"employment_type" "employment_type" DEFAULT 'FULL_TIME' NOT NULL,
	"location_label" text NOT NULL,
	"country_id" uuid,
	"corridor_id" uuid,
	"is_remote" boolean DEFAULT false NOT NULL,
	"experience_label" text,
	"description" text NOT NULL,
	"responsibilities" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"requirements" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"compensation_range" text,
	"status" "job_status" DEFAULT 'OPEN' NOT NULL,
	"published_at" timestamp with time zone,
	"closes_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "job_postings_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "job_postings_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"organization_id" text,
	"channel" "notification_channel" DEFAULT 'IN_APP' NOT NULL,
	"type" text NOT NULL,
	"title" text NOT NULL,
	"body" text NOT NULL,
	"action_url" text,
	"is_read" boolean DEFAULT false NOT NULL,
	"read_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "webhook_deliveries" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"endpoint_id" uuid NOT NULL,
	"event_type" text NOT NULL,
	"payload" jsonb NOT NULL,
	"response_status" integer,
	"response_body" text,
	"latency_ms" integer,
	"attempt_count" integer DEFAULT 1 NOT NULL,
	"succeeded" boolean DEFAULT false NOT NULL,
	"delivered_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "webhook_endpoints" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organization_id" text NOT NULL,
	"url" text NOT NULL,
	"secret_hash" text NOT NULL,
	"subscribed_events" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "announcements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"title" text NOT NULL,
	"body_markdown" text NOT NULL,
	"audience" "announcement_audience" DEFAULT 'ALL_PORTAL' NOT NULL,
	"department_id" uuid,
	"author_user_id" text NOT NULL,
	"priority" "priority_level" DEFAULT 'MEDIUM' NOT NULL,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "announcements_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "departments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"parent_id" uuid,
	"code" varchar(32) NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"head_user_id" text,
	"corridor_id" uuid,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "departments_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "volunteer_hours_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"workforce_profile_id" uuid NOT NULL,
	"department_id" uuid,
	"approver_user_id" text,
	"work_date" timestamp with time zone NOT NULL,
	"hours_logged" numeric(6, 2) NOT NULL,
	"activity_summary" text NOT NULL,
	"stipend_amount" numeric(12, 2),
	"currency_code" varchar(3),
	"payout_status" "payment_status" DEFAULT 'PENDING' NOT NULL,
	"approved_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "volunteer_hours_logs_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "workforce_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"employee_code" varchar(64),
	"user_id" text NOT NULL,
	"worker_type" "worker_type" DEFAULT 'EMPLOYEE' NOT NULL,
	"department_id" uuid,
	"manager_user_id" text,
	"job_title" text NOT NULL,
	"bio" text,
	"country_id" uuid,
	"corridor_id" uuid,
	"skills" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"languages" jsonb DEFAULT '["en"]'::jsonb NOT NULL,
	"availability_status" "availability_status" DEFAULT 'AVAILABLE' NOT NULL,
	"volunteer_hours_total" numeric(8, 2) DEFAULT '0.00' NOT NULL,
	"stipend_rate_hourly" numeric(10, 2),
	"currency_code" varchar(3),
	"source_application_id" uuid,
	"onboarding_completed" boolean DEFAULT false NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ended_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workforce_profiles_employee_code_unique" UNIQUE("employee_code"),
	CONSTRAINT "workforce_profiles_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "research_paper_citations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"paper_id" uuid NOT NULL,
	"citation_key" varchar(64) NOT NULL,
	"source_type" "citation_source_type" DEFAULT 'ACADEMIC_PAPER' NOT NULL,
	"title" text NOT NULL,
	"authors" text,
	"publication_year" integer,
	"publisher_or_journal" text,
	"url" text,
	"doi" text,
	"linked_survey_id" uuid,
	"linked_report_id" uuid,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "research_paper_collaborators" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"paper_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"role" "paper_collaborator_role" DEFAULT 'CO_AUTHOR' NOT NULL,
	"author_order" integer DEFAULT 1 NOT NULL,
	"contribution_summary" text,
	"can_edit" boolean DEFAULT true NOT NULL,
	"can_approve" boolean DEFAULT false NOT NULL,
	"invited_by_id" text,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "research_paper_comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"paper_id" uuid NOT NULL,
	"parent_id" uuid,
	"section_ref" text,
	"author_user_id" text NOT NULL,
	"body" text NOT NULL,
	"is_resolved" boolean DEFAULT false NOT NULL,
	"resolved_by_id" text,
	"resolved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "research_paper_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"paper_id" uuid NOT NULL,
	"version_id" uuid,
	"reviewer_user_id" text NOT NULL,
	"recommendation" "review_recommendation" NOT NULL,
	"methodology_score" integer,
	"clarity_score" integer,
	"empirical_rigor_score" integer,
	"comments_to_authors" text NOT NULL,
	"confidential_notes_to_director" text,
	"is_blind_review" boolean DEFAULT false NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "research_paper_reviews_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "research_paper_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"paper_id" uuid NOT NULL,
	"version_number" integer NOT NULL,
	"change_summary" text,
	"title_snapshot" text NOT NULL,
	"abstract_snapshot" text,
	"body_markdown_snapshot" text NOT NULL,
	"structured_sections_snapshot" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "research_papers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"subtitle" text,
	"abstract" text,
	"paper_type" "paper_type" DEFAULT 'WORKING_PAPER' NOT NULL,
	"workflow_stage" "paper_workflow_stage" DEFAULT 'DRAFTING' NOT NULL,
	"project_id" uuid,
	"department_id" uuid,
	"corridor_id" uuid,
	"country_id" uuid,
	"lead_author_user_id" text NOT NULL,
	"body_markdown" text DEFAULT '' NOT NULL,
	"structured_sections" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"keywords" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"current_version_number" integer DEFAULT 1 NOT NULL,
	"doi_identifier" varchar(128),
	"target_publication_desk" text,
	"linked_report_id" uuid,
	"is_public" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "research_papers_doc_code_unique" UNIQUE("doc_code"),
	CONSTRAINT "research_papers_slug_unique" UNIQUE("slug"),
	CONSTRAINT "research_papers_doi_identifier_unique" UNIQUE("doi_identifier")
);
--> statement-breakpoint
CREATE TABLE "workspace_tasks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"task_code" varchar(64),
	"title" text NOT NULL,
	"description" text,
	"priority" "priority_level" DEFAULT 'MEDIUM' NOT NULL,
	"status" "task_status" DEFAULT 'TODO' NOT NULL,
	"department_id" uuid,
	"project_id" uuid,
	"paper_id" uuid,
	"assignee_user_id" text,
	"reporter_user_id" text,
	"estimated_hours" numeric(6, 2),
	"actual_hours" numeric(6, 2),
	"tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"due_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "workspace_tasks_task_code_unique" UNIQUE("task_code")
);
--> statement-breakpoint
CREATE TABLE "conversation_participants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"role" "conversation_role" DEFAULT 'MEMBER' NOT NULL,
	"is_muted" boolean DEFAULT false NOT NULL,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"last_read_at" timestamp with time zone,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"left_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "conversations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"conversation_type" "conversation_type" DEFAULT 'DIRECT' NOT NULL,
	"title" text,
	"slug" text,
	"description" text,
	"organization_id" text,
	"department_id" uuid,
	"project_id" uuid,
	"paper_id" uuid,
	"is_private" boolean DEFAULT true NOT NULL,
	"is_archived" boolean DEFAULT false NOT NULL,
	"created_by_id" text,
	"last_message_at" timestamp with time zone,
	"last_message_preview" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "conversations_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "message_reactions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"message_id" uuid NOT NULL,
	"user_id" text NOT NULL,
	"emoji" varchar(32) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"sender_user_id" text,
	"reply_to_message_id" uuid,
	"message_type" "message_type" DEFAULT 'TEXT' NOT NULL,
	"body" text NOT NULL,
	"attachments" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"mentioned_user_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_pinned" boolean DEFAULT false NOT NULL,
	"edited_at" timestamp with time zone,
	"deleted_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notification_preferences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"category" varchar(64) NOT NULL,
	"channel" "notification_channel" NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"digest_frequency" "digest_frequency" DEFAULT 'INSTANT' NOT NULL,
	"quiet_hours" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "consent_forms" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"project_id" uuid NOT NULL,
	"survey_id" uuid,
	"ethics_approval_id" uuid,
	"version_number" integer DEFAULT 1 NOT NULL,
	"language_code" varchar(10) DEFAULT 'en' NOT NULL,
	"title" text NOT NULL,
	"consent_body_markdown" text NOT NULL,
	"content_sha256" varchar(64) NOT NULL,
	"requires_guardian_consent" boolean DEFAULT false NOT NULL,
	"allows_audio_recording" boolean DEFAULT false NOT NULL,
	"allows_cross_border_transfer" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consent_forms_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
CREATE TABLE "consent_records" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"consent_form_id" uuid NOT NULL,
	"project_id" uuid NOT NULL,
	"survey_id" uuid,
	"respondent_id" uuid,
	"user_id" text,
	"field_agent_id" uuid,
	"consent_method" "consent_method" NOT NULL,
	"consent_status" "consent_status" DEFAULT 'GRANTED' NOT NULL,
	"guardian_name" text,
	"guardian_relationship" text,
	"proof_attachment_id" uuid,
	"ip_address_hash" text,
	"latitude" numeric(10, 7),
	"longitude" numeric(10, 7),
	"granted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"withdrawn_at" timestamp with time zone,
	"withdrawal_reason" text,
	"data_erasure_requested_at" timestamp with time zone,
	"data_erasure_completed_at" timestamp with time zone,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ethics_approvals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"doc_code" varchar(64),
	"project_id" uuid NOT NULL,
	"country_id" uuid NOT NULL,
	"jurisdiction_id" uuid,
	"review_board_name" text NOT NULL,
	"external_permit_number" varchar(128),
	"risk_category" "ethics_risk_category" DEFAULT 'MINIMAL_RISK' NOT NULL,
	"approval_status" "ethics_approval_status" DEFAULT 'PENDING_REVIEW' NOT NULL,
	"principal_investigator_id" text,
	"ethics_officer_id" text,
	"protocol_summary" text NOT NULL,
	"data_anonymization_plan" text,
	"protocol_document_url" text,
	"approval_certificate_url" text,
	"conditions" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"approved_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"naming_series_key" varchar(64),
	"doc_status" "doc_status" DEFAULT 'DRAFT' NOT NULL,
	"amendment_number" integer DEFAULT 0 NOT NULL,
	"submitted_at" timestamp with time zone,
	"submitted_by_id" text,
	"cancelled_at" timestamp with time zone,
	"cancelled_by_id" text,
	"cancellation_reason" text,
	"deleted_at" timestamp with time zone,
	"deleted_by_id" text,
	"amended_from_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ethics_approvals_doc_code_unique" UNIQUE("doc_code")
);
--> statement-breakpoint
ALTER TABLE "countries" ADD CONSTRAINT "countries_default_currency_code_currencies_code_fk" FOREIGN KEY ("default_currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "regions" ADD CONSTRAINT "regions_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "regulatory_jurisdictions" ADD CONSTRAINT "regulatory_jurisdictions_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_corridor_countries" ADD CONSTRAINT "trade_corridor_countries_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trade_corridor_countries" ADD CONSTRAINT "trade_corridor_countries_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "api_keys" ADD CONSTRAINT "api_keys_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "api_keys" ADD CONSTRAINT "api_keys_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invitations" ADD CONSTRAINT "invitations_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invitations" ADD CONSTRAINT "invitations_inviter_id_users_id_fk" FOREIGN KEY ("inviter_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "members" ADD CONSTRAINT "members_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "members" ADD CONSTRAINT "members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organizations" ADD CONSTRAINT "organizations_headquarters_country_id_countries_id_fk" FOREIGN KEY ("headquarters_country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_status_logs" ADD CONSTRAINT "document_status_logs_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "document_status_logs" ADD CONSTRAINT "document_status_logs_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "naming_series" ADD CONSTRAINT "naming_series_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "permission_overrides" ADD CONSTRAINT "permission_overrides_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "permission_overrides" ADD CONSTRAINT "permission_overrides_permission_id_permissions_id_fk" FOREIGN KEY ("permission_id") REFERENCES "public"."permissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "permission_overrides" ADD CONSTRAINT "permission_overrides_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "permission_overrides" ADD CONSTRAINT "permission_overrides_granted_by_id_users_id_fk" FOREIGN KEY ("granted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_permissions_id_fk" FOREIGN KEY ("permission_id") REFERENCES "public"."permissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role_assignments" ADD CONSTRAINT "user_role_assignments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role_assignments" ADD CONSTRAINT "user_role_assignments_role_id_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role_assignments" ADD CONSTRAINT "user_role_assignments_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_role_assignments" ADD CONSTRAINT "user_role_assignments_assigned_by_id_users_id_fk" FOREIGN KEY ("assigned_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "media_attachments" ADD CONSTRAINT "media_attachments_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "media_attachments" ADD CONSTRAINT "media_attachments_response_id_survey_responses_id_fk" FOREIGN KEY ("response_id") REFERENCES "public"."survey_responses"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "panels" ADD CONSTRAINT "panels_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "panels" ADD CONSTRAINT "panels_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qualitative_sessions" ADD CONSTRAINT "qualitative_sessions_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qualitative_sessions" ADD CONSTRAINT "qualitative_sessions_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qualitative_sessions" ADD CONSTRAINT "qualitative_sessions_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qualitative_sessions" ADD CONSTRAINT "qualitative_sessions_moderator_user_id_users_id_fk" FOREIGN KEY ("moderator_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "qualitative_sessions" ADD CONSTRAINT "qualitative_sessions_transcript_attachment_id_media_attachments_id_fk" FOREIGN KEY ("transcript_attachment_id") REFERENCES "public"."media_attachments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "questions" ADD CONSTRAINT "questions_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_projects" ADD CONSTRAINT "research_projects_amended_from_id_research_projects_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondent_reward_transactions" ADD CONSTRAINT "respondent_reward_transactions_respondent_id_respondents_id_fk" FOREIGN KEY ("respondent_id") REFERENCES "public"."respondents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondent_reward_transactions" ADD CONSTRAINT "respondent_reward_transactions_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondents" ADD CONSTRAINT "respondents_panel_id_panels_id_fk" FOREIGN KEY ("panel_id") REFERENCES "public"."panels"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondents" ADD CONSTRAINT "respondents_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondents" ADD CONSTRAINT "respondents_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "respondents" ADD CONSTRAINT "respondents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_answers" ADD CONSTRAINT "survey_answers_response_id_survey_responses_id_fk" FOREIGN KEY ("response_id") REFERENCES "public"."survey_responses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_answers" ADD CONSTRAINT "survey_answers_question_id_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_invitations" ADD CONSTRAINT "survey_invitations_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_invitations" ADD CONSTRAINT "survey_invitations_respondent_id_respondents_id_fk" FOREIGN KEY ("respondent_id") REFERENCES "public"."respondents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_quotas" ADD CONSTRAINT "survey_quotas_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_quotas" ADD CONSTRAINT "survey_quotas_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_quotas" ADD CONSTRAINT "survey_quotas_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_responses" ADD CONSTRAINT "survey_responses_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_responses" ADD CONSTRAINT "survey_responses_respondent_id_respondents_id_fk" FOREIGN KEY ("respondent_id") REFERENCES "public"."respondents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_responses" ADD CONSTRAINT "survey_responses_quota_id_survey_quotas_id_fk" FOREIGN KEY ("quota_id") REFERENCES "public"."survey_quotas"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "surveys" ADD CONSTRAINT "surveys_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "surveys" ADD CONSTRAINT "surveys_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "surveys" ADD CONSTRAINT "surveys_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "surveys" ADD CONSTRAINT "surveys_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "surveys" ADD CONSTRAINT "surveys_amended_from_id_surveys_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."surveys"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "synthetic_runs" ADD CONSTRAINT "synthetic_runs_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "synthetic_runs" ADD CONSTRAINT "synthetic_runs_target_country_id_countries_id_fk" FOREIGN KEY ("target_country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_options" ADD CONSTRAINT "poll_options_poll_id_polls_id_fk" FOREIGN KEY ("poll_id") REFERENCES "public"."polls"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_series" ADD CONSTRAINT "poll_series_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_series" ADD CONSTRAINT "poll_series_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_series" ADD CONSTRAINT "poll_series_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_poll_id_polls_id_fk" FOREIGN KEY ("poll_id") REFERENCES "public"."polls"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_option_id_poll_options_id_fk" FOREIGN KEY ("option_id") REFERENCES "public"."poll_options"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_respondent_id_respondents_id_fk" FOREIGN KEY ("respondent_id") REFERENCES "public"."respondents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "poll_votes" ADD CONSTRAINT "poll_votes_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_series_id_poll_series_id_fk" FOREIGN KEY ("series_id") REFERENCES "public"."poll_series"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "polls" ADD CONSTRAINT "polls_amended_from_id_polls_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."polls"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_edges" ADD CONSTRAINT "graph_edges_source_node_id_graph_nodes_id_fk" FOREIGN KEY ("source_node_id") REFERENCES "public"."graph_nodes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_edges" ADD CONSTRAINT "graph_edges_target_node_id_graph_nodes_id_fk" FOREIGN KEY ("target_node_id") REFERENCES "public"."graph_nodes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "graph_nodes" ADD CONSTRAINT "graph_nodes_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_insights" ADD CONSTRAINT "market_insights_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_insights" ADD CONSTRAINT "market_insights_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_insights" ADD CONSTRAINT "market_insights_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_signals" ADD CONSTRAINT "market_signals_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_signals" ADD CONSTRAINT "market_signals_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_documents" ADD CONSTRAINT "deal_documents_deal_room_id_deal_rooms_id_fk" FOREIGN KEY ("deal_room_id") REFERENCES "public"."deal_rooms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_documents" ADD CONSTRAINT "deal_documents_uploader_id_users_id_fk" FOREIGN KEY ("uploader_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_owner_organization_id_organizations_id_fk" FOREIGN KEY ("owner_organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_target_country_id_countries_id_fk" FOREIGN KEY ("target_country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_source_insight_id_market_insights_id_fk" FOREIGN KEY ("source_insight_id") REFERENCES "public"."market_insights"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_opportunities" ADD CONSTRAINT "deal_opportunities_amended_from_id_deal_opportunities_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."deal_opportunities"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_messages" ADD CONSTRAINT "deal_room_messages_deal_room_id_deal_rooms_id_fk" FOREIGN KEY ("deal_room_id") REFERENCES "public"."deal_rooms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_messages" ADD CONSTRAINT "deal_room_messages_sender_user_id_users_id_fk" FOREIGN KEY ("sender_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_messages" ADD CONSTRAINT "deal_room_messages_attachment_doc_id_deal_documents_id_fk" FOREIGN KEY ("attachment_doc_id") REFERENCES "public"."deal_documents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_participants" ADD CONSTRAINT "deal_room_participants_deal_room_id_deal_rooms_id_fk" FOREIGN KEY ("deal_room_id") REFERENCES "public"."deal_rooms"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_participants" ADD CONSTRAINT "deal_room_participants_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_room_participants" ADD CONSTRAINT "deal_room_participants_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_deal_opportunity_id_deal_opportunities_id_fk" FOREIGN KEY ("deal_opportunity_id") REFERENCES "public"."deal_opportunities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_host_organization_id_organizations_id_fk" FOREIGN KEY ("host_organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_partner_organization_id_organizations_id_fk" FOREIGN KEY ("partner_organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deal_rooms" ADD CONSTRAINT "deal_rooms_amended_from_id_deal_rooms_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."deal_rooms"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "distributor_profiles" ADD CONSTRAINT "distributor_profiles_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "distributor_profiles" ADD CONSTRAINT "distributor_profiles_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "matches" ADD CONSTRAINT "matches_deal_opportunity_id_deal_opportunities_id_fk" FOREIGN KEY ("deal_opportunity_id") REFERENCES "public"."deal_opportunities"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "matches" ADD CONSTRAINT "matches_distributor_profile_id_distributor_profiles_id_fk" FOREIGN KEY ("distributor_profile_id") REFERENCES "public"."distributor_profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_agents" ADD CONSTRAINT "field_agents_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_agents" ADD CONSTRAINT "field_agents_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaign_assignments" ADD CONSTRAINT "field_campaign_assignments_field_campaign_id_field_campaigns_id_fk" FOREIGN KEY ("field_campaign_id") REFERENCES "public"."field_campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaign_assignments" ADD CONSTRAINT "field_campaign_assignments_field_agent_id_field_agents_id_fk" FOREIGN KEY ("field_agent_id") REFERENCES "public"."field_agents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaign_assignments" ADD CONSTRAINT "field_campaign_assignments_supervisor_user_id_users_id_fk" FOREIGN KEY ("supervisor_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaign_assignments" ADD CONSTRAINT "field_campaign_assignments_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_campaigns" ADD CONSTRAINT "field_campaigns_amended_from_id_field_campaigns_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."field_campaigns"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_field_submission_id_field_submissions_id_fk" FOREIGN KEY ("field_submission_id") REFERENCES "public"."field_submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_auditor_id_users_id_fk" FOREIGN KEY ("auditor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_quality_audits" ADD CONSTRAINT "field_quality_audits_amended_from_id_field_quality_audits_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."field_quality_audits"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_submissions" ADD CONSTRAINT "field_submissions_field_campaign_id_field_campaigns_id_fk" FOREIGN KEY ("field_campaign_id") REFERENCES "public"."field_campaigns"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_submissions" ADD CONSTRAINT "field_submissions_field_agent_id_field_agents_id_fk" FOREIGN KEY ("field_agent_id") REFERENCES "public"."field_agents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "field_submissions" ADD CONSTRAINT "field_submissions_survey_response_id_survey_responses_id_fk" FOREIGN KEY ("survey_response_id") REFERENCES "public"."survey_responses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_comments" ADD CONSTRAINT "blog_comments_post_id_blog_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_comments" ADD CONSTRAINT "blog_comments_parent_id_blog_comments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_comments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_comments" ADD CONSTRAINT "blog_comments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_comments" ADD CONSTRAINT "blog_comments_moderated_by_id_users_id_fk" FOREIGN KEY ("moderated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_post_tags" ADD CONSTRAINT "blog_post_tags_post_id_blog_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_post_tags" ADD CONSTRAINT "blog_post_tags_tag_id_tags_id_fk" FOREIGN KEY ("tag_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_author_id_editorial_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."editorial_authors"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_category_id_content_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."content_categories"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_amended_from_id_blog_posts_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."blog_posts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_reactions" ADD CONSTRAINT "blog_reactions_post_id_blog_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "blog_reactions" ADD CONSTRAINT "blog_reactions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "content_categories" ADD CONSTRAINT "content_categories_parent_id_content_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."content_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "editorial_authors" ADD CONSTRAINT "editorial_authors_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "newsletter_subscribers" ADD CONSTRAINT "newsletter_subscribers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_briefs" ADD CONSTRAINT "research_briefs_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_briefs" ADD CONSTRAINT "research_briefs_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_briefs" ADD CONSTRAINT "research_briefs_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_briefs" ADD CONSTRAINT "research_briefs_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_briefs" ADD CONSTRAINT "research_briefs_amended_from_id_research_briefs_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."research_briefs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_category_id_content_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."content_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_source_project_id_research_projects_id_fk" FOREIGN KEY ("source_project_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_author_id_editorial_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."editorial_authors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_reports" ADD CONSTRAINT "research_reports_amended_from_id_research_reports_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."research_reports"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_bids" ADD CONSTRAINT "auction_bids_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_bids" ADD CONSTRAINT "auction_bids_bidder_user_id_users_id_fk" FOREIGN KEY ("bidder_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auction_bids" ADD CONSTRAINT "auction_bids_bidder_organization_id_organizations_id_fk" FOREIGN KEY ("bidder_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_product_id_catalog_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."catalog_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_vendor_store_id_vendor_stores_id_fk" FOREIGN KEY ("vendor_store_id") REFERENCES "public"."vendor_stores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auctions" ADD CONSTRAINT "auctions_amended_from_id_auctions_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."auctions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_cart_id_shopping_carts_id_fk" FOREIGN KEY ("cart_id") REFERENCES "public"."shopping_carts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cart_items" ADD CONSTRAINT "cart_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_vendor_store_id_vendor_stores_id_fk" FOREIGN KEY ("vendor_store_id") REFERENCES "public"."vendor_stores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_category_id_marketplace_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."marketplace_categories"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_tested_product_id_tested_products_id_fk" FOREIGN KEY ("tested_product_id") REFERENCES "public"."tested_products"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_research_report_id_research_reports_id_fk" FOREIGN KEY ("research_report_id") REFERENCES "public"."research_reports"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "catalog_products" ADD CONSTRAINT "catalog_products_origin_country_id_countries_id_fk" FOREIGN KEY ("origin_country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_metrics" ADD CONSTRAINT "commercialization_metrics_tested_product_id_tested_products_id_fk" FOREIGN KEY ("tested_product_id") REFERENCES "public"."tested_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_metrics" ADD CONSTRAINT "commercialization_metrics_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_order_items" ADD CONSTRAINT "commercialization_order_items_order_id_commercialization_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."commercialization_orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_order_items" ADD CONSTRAINT "commercialization_order_items_listing_id_market_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."market_listings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_buyer_user_id_users_id_fk" FOREIGN KEY ("buyer_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_destination_country_id_countries_id_fk" FOREIGN KEY ("destination_country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "commercialization_orders" ADD CONSTRAINT "commercialization_orders_amended_from_id_commercialization_orders_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."commercialization_orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "coupons" ADD CONSTRAINT "coupons_vendor_store_id_vendor_stores_id_fk" FOREIGN KEY ("vendor_store_id") REFERENCES "public"."vendor_stores"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "coupons" ADD CONSTRAINT "coupons_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "digital_entitlements" ADD CONSTRAINT "digital_entitlements_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "digital_entitlements" ADD CONSTRAINT "digital_entitlements_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "digital_entitlements" ADD CONSTRAINT "digital_entitlements_order_item_id_order_items_id_fk" FOREIGN KEY ("order_item_id") REFERENCES "public"."order_items"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "digital_entitlements" ADD CONSTRAINT "digital_entitlements_research_report_id_research_reports_id_fk" FOREIGN KEY ("research_report_id") REFERENCES "public"."research_reports"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "digital_entitlements" ADD CONSTRAINT "digital_entitlements_catalog_product_id_catalog_products_id_fk" FOREIGN KEY ("catalog_product_id") REFERENCES "public"."catalog_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_listings" ADD CONSTRAINT "market_listings_tested_product_id_tested_products_id_fk" FOREIGN KEY ("tested_product_id") REFERENCES "public"."tested_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_listings" ADD CONSTRAINT "market_listings_target_country_id_countries_id_fk" FOREIGN KEY ("target_country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "market_listings" ADD CONSTRAINT "market_listings_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "marketplace_categories" ADD CONSTRAINT "marketplace_categories_parent_id_marketplace_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."marketplace_categories"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_vendor_store_id_vendor_stores_id_fk" FOREIGN KEY ("vendor_store_id") REFERENCES "public"."vendor_stores"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_product_id_catalog_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."catalog_products"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_variant_id_product_variants_id_fk" FOREIGN KEY ("variant_id") REFERENCES "public"."product_variants"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_vendor_store_id_vendor_stores_id_fk" FOREIGN KEY ("vendor_store_id") REFERENCES "public"."vendor_stores"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_shipments" ADD CONSTRAINT "order_shipments_amended_from_id_order_shipments_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."order_shipments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_buyer_user_id_users_id_fk" FOREIGN KEY ("buyer_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_buyer_organization_id_organizations_id_fk" FOREIGN KEY ("buyer_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_shipping_address_id_shipping_addresses_id_fk" FOREIGN KEY ("shipping_address_id") REFERENCES "public"."shipping_addresses"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_coupon_id_coupons_id_fk" FOREIGN KEY ("coupon_id") REFERENCES "public"."coupons"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_amended_from_id_orders_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_reviews" ADD CONSTRAINT "product_reviews_product_id_catalog_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."catalog_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_reviews" ADD CONSTRAINT "product_reviews_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_reviews" ADD CONSTRAINT "product_reviews_order_item_id_order_items_id_fk" FOREIGN KEY ("order_item_id") REFERENCES "public"."order_items"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_product_id_catalog_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."catalog_products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_variants" ADD CONSTRAINT "product_variants_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_addresses" ADD CONSTRAINT "shipping_addresses_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_addresses" ADD CONSTRAINT "shipping_addresses_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_addresses" ADD CONSTRAINT "shipping_addresses_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shipping_addresses" ADD CONSTRAINT "shipping_addresses_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_carts" ADD CONSTRAINT "shopping_carts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_carts" ADD CONSTRAINT "shopping_carts_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "shopping_carts" ADD CONSTRAINT "shopping_carts_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tested_products" ADD CONSTRAINT "tested_products_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tested_products" ADD CONSTRAINT "tested_products_origin_country_id_countries_id_fk" FOREIGN KEY ("origin_country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vendor_stores" ADD CONSTRAINT "vendor_stores_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vendor_stores" ADD CONSTRAINT "vendor_stores_owner_user_id_users_id_fk" FOREIGN KEY ("owner_user_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vendor_stores" ADD CONSTRAINT "vendor_stores_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vendor_stores" ADD CONSTRAINT "vendor_stores_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_auction_id_auctions_id_fk" FOREIGN KEY ("auction_id") REFERENCES "public"."auctions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_deal_room_id_deal_rooms_id_fk" FOREIGN KEY ("deal_room_id") REFERENCES "public"."deal_rooms"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_buyer_organization_id_organizations_id_fk" FOREIGN KEY ("buyer_organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_seller_organization_id_organizations_id_fk" FOREIGN KEY ("seller_organization_id") REFERENCES "public"."organizations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "escrow_accounts" ADD CONSTRAINT "escrow_accounts_amended_from_id_escrow_accounts_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."escrow_accounts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_subscription_id_organization_subscriptions_id_fk" FOREIGN KEY ("subscription_id") REFERENCES "public"."organization_subscriptions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_amended_from_id_invoices_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."invoices"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_plan_id_subscription_plans_id_fk" FOREIGN KEY ("plan_id") REFERENCES "public"."subscription_plans"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "organization_subscriptions" ADD CONSTRAINT "organization_subscriptions_amended_from_id_organization_subscriptions_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."organization_subscriptions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_subscription_id_organization_subscriptions_id_fk" FOREIGN KEY ("subscription_id") REFERENCES "public"."organization_subscriptions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_deal_room_id_deal_rooms_id_fk" FOREIGN KEY ("deal_room_id") REFERENCES "public"."deal_rooms"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_payer_user_id_users_id_fk" FOREIGN KEY ("payer_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_transactions" ADD CONSTRAINT "payment_transactions_amended_from_id_payment_transactions_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."payment_transactions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "subscription_plans" ADD CONSTRAINT "subscription_plans_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_assigned_lead_user_id_users_id_fk" FOREIGN KEY ("assigned_lead_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_converted_organization_id_organizations_id_fk" FOREIGN KEY ("converted_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_converted_project_id_research_projects_id_fk" FOREIGN KEY ("converted_project_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consultation_inquiries" ADD CONSTRAINT "consultation_inquiries_amended_from_id_consultation_inquiries_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."consultation_inquiries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_job_posting_id_job_postings_id_fk" FOREIGN KEY ("job_posting_id") REFERENCES "public"."job_postings"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_applicant_user_id_users_id_fk" FOREIGN KEY ("applicant_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_applications" ADD CONSTRAINT "job_applications_reviewer_id_users_id_fk" FOREIGN KEY ("reviewer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "job_postings" ADD CONSTRAINT "job_postings_amended_from_id_job_postings_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."job_postings"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "webhook_deliveries" ADD CONSTRAINT "webhook_deliveries_endpoint_id_webhook_endpoints_id_fk" FOREIGN KEY ("endpoint_id") REFERENCES "public"."webhook_endpoints"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "webhook_endpoints" ADD CONSTRAINT "webhook_endpoints_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "announcements" ADD CONSTRAINT "announcements_amended_from_id_announcements_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."announcements"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "departments" ADD CONSTRAINT "departments_parent_id_departments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "departments" ADD CONSTRAINT "departments_head_user_id_users_id_fk" FOREIGN KEY ("head_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "departments" ADD CONSTRAINT "departments_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_workforce_profile_id_workforce_profiles_id_fk" FOREIGN KEY ("workforce_profile_id") REFERENCES "public"."workforce_profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_approver_user_id_users_id_fk" FOREIGN KEY ("approver_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "volunteer_hours_logs" ADD CONSTRAINT "volunteer_hours_logs_amended_from_id_volunteer_hours_logs_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."volunteer_hours_logs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_manager_user_id_users_id_fk" FOREIGN KEY ("manager_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_currency_code_currencies_code_fk" FOREIGN KEY ("currency_code") REFERENCES "public"."currencies"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workforce_profiles" ADD CONSTRAINT "workforce_profiles_source_application_id_job_applications_id_fk" FOREIGN KEY ("source_application_id") REFERENCES "public"."job_applications"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_citations" ADD CONSTRAINT "research_paper_citations_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_citations" ADD CONSTRAINT "research_paper_citations_linked_survey_id_surveys_id_fk" FOREIGN KEY ("linked_survey_id") REFERENCES "public"."surveys"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_citations" ADD CONSTRAINT "research_paper_citations_linked_report_id_research_reports_id_fk" FOREIGN KEY ("linked_report_id") REFERENCES "public"."research_reports"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_collaborators" ADD CONSTRAINT "research_paper_collaborators_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_collaborators" ADD CONSTRAINT "research_paper_collaborators_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_collaborators" ADD CONSTRAINT "research_paper_collaborators_invited_by_id_users_id_fk" FOREIGN KEY ("invited_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_comments" ADD CONSTRAINT "research_paper_comments_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_comments" ADD CONSTRAINT "research_paper_comments_parent_id_research_paper_comments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."research_paper_comments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_comments" ADD CONSTRAINT "research_paper_comments_author_user_id_users_id_fk" FOREIGN KEY ("author_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_comments" ADD CONSTRAINT "research_paper_comments_resolved_by_id_users_id_fk" FOREIGN KEY ("resolved_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_version_id_research_paper_versions_id_fk" FOREIGN KEY ("version_id") REFERENCES "public"."research_paper_versions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_reviewer_user_id_users_id_fk" FOREIGN KEY ("reviewer_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_reviews" ADD CONSTRAINT "research_paper_reviews_amended_from_id_research_paper_reviews_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."research_paper_reviews"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_versions" ADD CONSTRAINT "research_paper_versions_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_paper_versions" ADD CONSTRAINT "research_paper_versions_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_corridor_id_trade_corridors_id_fk" FOREIGN KEY ("corridor_id") REFERENCES "public"."trade_corridors"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_lead_author_user_id_users_id_fk" FOREIGN KEY ("lead_author_user_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_linked_report_id_research_reports_id_fk" FOREIGN KEY ("linked_report_id") REFERENCES "public"."research_reports"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "research_papers" ADD CONSTRAINT "research_papers_amended_from_id_research_papers_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."research_papers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workspace_tasks" ADD CONSTRAINT "workspace_tasks_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workspace_tasks" ADD CONSTRAINT "workspace_tasks_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workspace_tasks" ADD CONSTRAINT "workspace_tasks_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workspace_tasks" ADD CONSTRAINT "workspace_tasks_assignee_user_id_users_id_fk" FOREIGN KEY ("assignee_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workspace_tasks" ADD CONSTRAINT "workspace_tasks_reporter_user_id_users_id_fk" FOREIGN KEY ("reporter_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversation_participants" ADD CONSTRAINT "conversation_participants_conversation_id_conversations_id_fk" FOREIGN KEY ("conversation_id") REFERENCES "public"."conversations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversation_participants" ADD CONSTRAINT "conversation_participants_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_organization_id_organizations_id_fk" FOREIGN KEY ("organization_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_department_id_departments_id_fk" FOREIGN KEY ("department_id") REFERENCES "public"."departments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_paper_id_research_papers_id_fk" FOREIGN KEY ("paper_id") REFERENCES "public"."research_papers"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_created_by_id_users_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "message_reactions" ADD CONSTRAINT "message_reactions_message_id_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."messages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "message_reactions" ADD CONSTRAINT "message_reactions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_conversation_id_conversations_id_fk" FOREIGN KEY ("conversation_id") REFERENCES "public"."conversations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_sender_user_id_users_id_fk" FOREIGN KEY ("sender_user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_reply_to_message_id_messages_id_fk" FOREIGN KEY ("reply_to_message_id") REFERENCES "public"."messages"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "notification_preferences" ADD CONSTRAINT "notification_preferences_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_ethics_approval_id_ethics_approvals_id_fk" FOREIGN KEY ("ethics_approval_id") REFERENCES "public"."ethics_approvals"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_forms" ADD CONSTRAINT "consent_forms_amended_from_id_consent_forms_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."consent_forms"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_consent_form_id_consent_forms_id_fk" FOREIGN KEY ("consent_form_id") REFERENCES "public"."consent_forms"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_survey_id_surveys_id_fk" FOREIGN KEY ("survey_id") REFERENCES "public"."surveys"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_respondent_id_respondents_id_fk" FOREIGN KEY ("respondent_id") REFERENCES "public"."respondents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_field_agent_id_field_agents_id_fk" FOREIGN KEY ("field_agent_id") REFERENCES "public"."field_agents"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "consent_records" ADD CONSTRAINT "consent_records_proof_attachment_id_media_attachments_id_fk" FOREIGN KEY ("proof_attachment_id") REFERENCES "public"."media_attachments"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_project_id_research_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."research_projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_country_id_countries_id_fk" FOREIGN KEY ("country_id") REFERENCES "public"."countries"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_jurisdiction_id_regulatory_jurisdictions_id_fk" FOREIGN KEY ("jurisdiction_id") REFERENCES "public"."regulatory_jurisdictions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_principal_investigator_id_users_id_fk" FOREIGN KEY ("principal_investigator_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_ethics_officer_id_users_id_fk" FOREIGN KEY ("ethics_officer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_submitted_by_id_users_id_fk" FOREIGN KEY ("submitted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_cancelled_by_id_users_id_fk" FOREIGN KEY ("cancelled_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_deleted_by_id_users_id_fk" FOREIGN KEY ("deleted_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ethics_approvals" ADD CONSTRAINT "ethics_approvals_amended_from_id_ethics_approvals_id_fk" FOREIGN KEY ("amended_from_id") REFERENCES "public"."ethics_approvals"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_countries_region" ON "countries" USING btree ("region");--> statement-breakpoint
CREATE INDEX "idx_countries_active" ON "countries" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_countries_currency" ON "countries" USING btree ("default_currency_code");--> statement-breakpoint
CREATE INDEX "idx_regions_country" ON "regions" USING btree ("country_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_regions_country_code" ON "regions" USING btree ("country_id","code");--> statement-breakpoint
CREATE INDEX "idx_regulatory_country" ON "regulatory_jurisdictions" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_corridor_countries_country" ON "trade_corridor_countries" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_trade_corridors_scope" ON "trade_corridors" USING btree ("scope");--> statement-breakpoint
CREATE INDEX "idx_trade_corridors_active" ON "trade_corridors" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_accounts_user" ON "accounts" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_accounts_provider_account" ON "accounts" USING btree ("provider_id","account_id");--> statement-breakpoint
CREATE INDEX "idx_api_keys_org" ON "api_keys" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_api_keys_user" ON "api_keys" USING btree ("user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_api_keys_hash" ON "api_keys" USING btree ("key_hash");--> statement-breakpoint
CREATE INDEX "idx_audit_logs_org" ON "audit_logs" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_audit_logs_actor" ON "audit_logs" USING btree ("actor_id");--> statement-breakpoint
CREATE INDEX "idx_audit_logs_entity" ON "audit_logs" USING btree ("entity_type","entity_id");--> statement-breakpoint
CREATE INDEX "idx_audit_logs_created" ON "audit_logs" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_invitations_org" ON "invitations" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_invitations_email" ON "invitations" USING btree ("email");--> statement-breakpoint
CREATE INDEX "idx_invitations_inviter" ON "invitations" USING btree ("inviter_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_members_org_user" ON "members" USING btree ("organization_id","user_id");--> statement-breakpoint
CREATE INDEX "idx_members_user" ON "members" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_organizations_slug" ON "organizations" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "idx_organizations_tier" ON "organizations" USING btree ("tier");--> statement-breakpoint
CREATE INDEX "idx_organizations_hq_country" ON "organizations" USING btree ("headquarters_country_id");--> statement-breakpoint
CREATE INDEX "idx_organizations_status" ON "organizations" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_sessions_user" ON "sessions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_sessions_token" ON "sessions" USING btree ("token");--> statement-breakpoint
CREATE INDEX "idx_sessions_active_org" ON "sessions" USING btree ("active_organization_id");--> statement-breakpoint
CREATE INDEX "idx_sessions_expires" ON "sessions" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "idx_users_email" ON "users" USING btree ("email");--> statement-breakpoint
CREATE INDEX "idx_users_country" ON "users" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_users_status" ON "users" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_users_system_role" ON "users" USING btree ("system_role");--> statement-breakpoint
CREATE INDEX "idx_verifications_identifier" ON "verifications" USING btree ("identifier");--> statement-breakpoint
CREATE INDEX "idx_verifications_expires" ON "verifications" USING btree ("expires_at");--> statement-breakpoint
CREATE INDEX "idx_doc_status_logs_doc" ON "document_status_logs" USING btree ("document_type","document_id");--> statement-breakpoint
CREATE INDEX "idx_doc_status_logs_code" ON "document_status_logs" USING btree ("document_code");--> statement-breakpoint
CREATE INDEX "idx_doc_status_logs_org" ON "document_status_logs" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_doc_status_logs_actor" ON "document_status_logs" USING btree ("actor_id");--> statement-breakpoint
CREATE INDEX "idx_doc_status_logs_created" ON "document_status_logs" USING btree ("created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_naming_series_unique_key_org" ON "naming_series" USING btree ("series_key","organization_id");--> statement-breakpoint
CREATE INDEX "idx_naming_series_doc_type" ON "naming_series" USING btree ("document_type");--> statement-breakpoint
CREATE INDEX "idx_naming_series_org" ON "naming_series" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_perm_overrides_user" ON "permission_overrides" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_perm_overrides_permission" ON "permission_overrides" USING btree ("permission_id");--> statement-breakpoint
CREATE INDEX "idx_perm_overrides_org" ON "permission_overrides" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_perm_overrides_granted_by" ON "permission_overrides" USING btree ("granted_by_id");--> statement-breakpoint
CREATE INDEX "idx_permissions_domain" ON "permissions" USING btree ("domain");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_permissions_domain_res_action" ON "permissions" USING btree ("domain","resource","action");--> statement-breakpoint
CREATE INDEX "idx_role_permissions_permission" ON "role_permissions" USING btree ("permission_id");--> statement-breakpoint
CREATE INDEX "idx_roles_scope" ON "roles" USING btree ("scope");--> statement-breakpoint
CREATE INDEX "idx_roles_priority" ON "roles" USING btree ("priority");--> statement-breakpoint
CREATE INDEX "idx_user_roles_user" ON "user_role_assignments" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_role" ON "user_role_assignments" USING btree ("role_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_org" ON "user_role_assignments" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_user_org" ON "user_role_assignments" USING btree ("user_id","organization_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_resource" ON "user_role_assignments" USING btree ("resource_type","resource_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_assigned_by" ON "user_role_assignments" USING btree ("assigned_by_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_user_roles_unique_assignment" ON "user_role_assignments" USING btree ("user_id","role_id","organization_id","resource_type","resource_id");--> statement-breakpoint
CREATE INDEX "idx_media_project" ON "media_attachments" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_media_response" ON "media_attachments" USING btree ("response_id");--> statement-breakpoint
CREATE INDEX "idx_media_type" ON "media_attachments" USING btree ("media_type");--> statement-breakpoint
CREATE INDEX "idx_panels_org" ON "panels" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_panels_country" ON "panels" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_panels_type" ON "panels" USING btree ("panel_type");--> statement-breakpoint
CREATE INDEX "idx_panels_status" ON "panels" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_qual_sessions_project" ON "qualitative_sessions" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_qual_sessions_country" ON "qualitative_sessions" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_qual_sessions_region" ON "qualitative_sessions" USING btree ("region_id");--> statement-breakpoint
CREATE INDEX "idx_qual_sessions_moderator" ON "qualitative_sessions" USING btree ("moderator_user_id");--> statement-breakpoint
CREATE INDEX "idx_qual_sessions_transcript" ON "qualitative_sessions" USING btree ("transcript_attachment_id");--> statement-breakpoint
CREATE INDEX "idx_questions_survey" ON "questions" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_questions_order" ON "questions" USING btree ("survey_id","order_index");--> statement-breakpoint
CREATE INDEX "idx_projects_org" ON "research_projects" USING btree ("organization_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_projects_org_slug" ON "research_projects" USING btree ("organization_id","slug");--> statement-breakpoint
CREATE INDEX "idx_projects_status" ON "research_projects" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_projects_created_by" ON "research_projects" USING btree ("created_by_id");--> statement-breakpoint
CREATE INDEX "idx_projects_doc_status" ON "research_projects" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_projects_submitted_by" ON "research_projects" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_projects_cancelled_by" ON "research_projects" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_projects_deleted_by" ON "research_projects" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_projects_amended_from" ON "research_projects" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_reward_tx_respondent" ON "respondent_reward_transactions" USING btree ("respondent_id");--> statement-breakpoint
CREATE INDEX "idx_reward_tx_currency" ON "respondent_reward_transactions" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_reward_tx_type" ON "respondent_reward_transactions" USING btree ("tx_type");--> statement-breakpoint
CREATE INDEX "idx_reward_tx_created" ON "respondent_reward_transactions" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_respondents_panel" ON "respondents" USING btree ("panel_id");--> statement-breakpoint
CREATE INDEX "idx_respondents_country" ON "respondents" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_respondents_region" ON "respondents" USING btree ("region_id");--> statement-breakpoint
CREATE INDEX "idx_respondents_user" ON "respondents" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_respondents_age_gender" ON "respondents" USING btree ("age_group","gender");--> statement-breakpoint
CREATE INDEX "idx_respondents_verification" ON "respondents" USING btree ("verification_level");--> statement-breakpoint
CREATE INDEX "idx_answers_response" ON "survey_answers" USING btree ("response_id");--> statement-breakpoint
CREATE INDEX "idx_answers_question" ON "survey_answers" USING btree ("question_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_answers_response_question" ON "survey_answers" USING btree ("response_id","question_id");--> statement-breakpoint
CREATE INDEX "idx_survey_invites_survey" ON "survey_invitations" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_survey_invites_respondent" ON "survey_invitations" USING btree ("respondent_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_survey_invites_unique" ON "survey_invitations" USING btree ("survey_id","respondent_id");--> statement-breakpoint
CREATE INDEX "idx_survey_quotas_survey" ON "survey_quotas" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_survey_quotas_country" ON "survey_quotas" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_survey_quotas_region" ON "survey_quotas" USING btree ("region_id");--> statement-breakpoint
CREATE INDEX "idx_responses_survey" ON "survey_responses" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_responses_respondent" ON "survey_responses" USING btree ("respondent_id");--> statement-breakpoint
CREATE INDEX "idx_responses_quota" ON "survey_responses" USING btree ("quota_id");--> statement-breakpoint
CREATE INDEX "idx_responses_synthetic" ON "survey_responses" USING btree ("is_synthetic");--> statement-breakpoint
CREATE INDEX "idx_responses_status" ON "survey_responses" USING btree ("completion_status");--> statement-breakpoint
CREATE INDEX "idx_surveys_project" ON "surveys" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_surveys_published" ON "surveys" USING btree ("is_published");--> statement-breakpoint
CREATE INDEX "idx_surveys_doc_status" ON "surveys" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_surveys_submitted_by" ON "surveys" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_surveys_cancelled_by" ON "surveys" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_surveys_deleted_by" ON "surveys" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_surveys_amended_from" ON "surveys" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_synthetic_project" ON "synthetic_runs" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_synthetic_country" ON "synthetic_runs" USING btree ("target_country_id");--> statement-breakpoint
CREATE INDEX "idx_poll_options_poll" ON "poll_options" USING btree ("poll_id");--> statement-breakpoint
CREATE INDEX "idx_poll_options_order" ON "poll_options" USING btree ("poll_id","order_index");--> statement-breakpoint
CREATE INDEX "idx_poll_series_org" ON "poll_series" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_poll_series_corridor" ON "poll_series" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_poll_series_created_by" ON "poll_series" USING btree ("created_by_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_poll" ON "poll_votes" USING btree ("poll_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_option" ON "poll_votes" USING btree ("option_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_poll_option" ON "poll_votes" USING btree ("poll_id","option_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_user" ON "poll_votes" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_respondent" ON "poll_votes" USING btree ("respondent_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_country" ON "poll_votes" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_poll_votes_region" ON "poll_votes" USING btree ("region_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_poll_votes_unique_user_opt" ON "poll_votes" USING btree ("poll_id","option_id","user_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_poll_votes_unique_fp_opt" ON "poll_votes" USING btree ("poll_id","option_id","voter_fingerprint_hash");--> statement-breakpoint
CREATE INDEX "idx_polls_series" ON "polls" USING btree ("series_id");--> statement-breakpoint
CREATE INDEX "idx_polls_org" ON "polls" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_polls_author" ON "polls" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "idx_polls_country" ON "polls" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_polls_corridor" ON "polls" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_polls_status_vis" ON "polls" USING btree ("status","visibility");--> statement-breakpoint
CREATE INDEX "idx_polls_published" ON "polls" USING btree ("published_at");--> statement-breakpoint
CREATE INDEX "idx_polls_doc_status" ON "polls" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_polls_submitted_by" ON "polls" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_polls_cancelled_by" ON "polls" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_polls_deleted_by" ON "polls" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_polls_amended_from" ON "polls" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_graph_edges_source" ON "graph_edges" USING btree ("source_node_id");--> statement-breakpoint
CREATE INDEX "idx_graph_edges_target" ON "graph_edges" USING btree ("target_node_id");--> statement-breakpoint
CREATE INDEX "idx_graph_edges_type" ON "graph_edges" USING btree ("relationship_type");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_graph_edges_unique_rel" ON "graph_edges" USING btree ("source_node_id","target_node_id","relationship_type");--> statement-breakpoint
CREATE INDEX "idx_graph_nodes_type" ON "graph_nodes" USING btree ("entity_type");--> statement-breakpoint
CREATE INDEX "idx_graph_nodes_country" ON "graph_nodes" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_graph_nodes_label" ON "graph_nodes" USING btree ("label");--> statement-breakpoint
CREATE INDEX "idx_insights_org" ON "market_insights" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_insights_country" ON "market_insights" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_insights_corridor" ON "market_insights" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_insights_category" ON "market_insights" USING btree ("category");--> statement-breakpoint
CREATE INDEX "idx_insights_public_published" ON "market_insights" USING btree ("is_public","published_at");--> statement-breakpoint
CREATE INDEX "idx_signals_country_sector" ON "market_signals" USING btree ("country_id","sector");--> statement-breakpoint
CREATE INDEX "idx_signals_corridor" ON "market_signals" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_signals_type" ON "market_signals" USING btree ("signal_type");--> statement-breakpoint
CREATE INDEX "idx_signals_detected" ON "market_signals" USING btree ("detected_at");--> statement-breakpoint
CREATE INDEX "idx_deal_docs_room" ON "deal_documents" USING btree ("deal_room_id");--> statement-breakpoint
CREATE INDEX "idx_deal_docs_uploader" ON "deal_documents" USING btree ("uploader_id");--> statement-breakpoint
CREATE INDEX "idx_deals_owner" ON "deal_opportunities" USING btree ("owner_organization_id");--> statement-breakpoint
CREATE INDEX "idx_deals_country" ON "deal_opportunities" USING btree ("target_country_id");--> statement-breakpoint
CREATE INDEX "idx_deals_corridor" ON "deal_opportunities" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_deals_source_insight" ON "deal_opportunities" USING btree ("source_insight_id");--> statement-breakpoint
CREATE INDEX "idx_deals_stage" ON "deal_opportunities" USING btree ("stage");--> statement-breakpoint
CREATE INDEX "idx_deals_doc_status" ON "deal_opportunities" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_deals_submitted_by" ON "deal_opportunities" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_deals_cancelled_by" ON "deal_opportunities" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_deals_deleted_by" ON "deal_opportunities" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_deals_amended_from" ON "deal_opportunities" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_deal_messages_room" ON "deal_room_messages" USING btree ("deal_room_id");--> statement-breakpoint
CREATE INDEX "idx_deal_messages_sender" ON "deal_room_messages" USING btree ("sender_user_id");--> statement-breakpoint
CREATE INDEX "idx_deal_messages_attachment" ON "deal_room_messages" USING btree ("attachment_doc_id");--> statement-breakpoint
CREATE INDEX "idx_deal_messages_created" ON "deal_room_messages" USING btree ("deal_room_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_deal_participants_room_user" ON "deal_room_participants" USING btree ("deal_room_id","user_id");--> statement-breakpoint
CREATE INDEX "idx_deal_participants_user" ON "deal_room_participants" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_deal_participants_org" ON "deal_room_participants" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_opportunity" ON "deal_rooms" USING btree ("deal_opportunity_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_host" ON "deal_rooms" USING btree ("host_organization_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_partner" ON "deal_rooms" USING btree ("partner_organization_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_status" ON "deal_rooms" USING btree ("room_status");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_doc_status" ON "deal_rooms" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_submitted_by" ON "deal_rooms" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_cancelled_by" ON "deal_rooms" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_deleted_by" ON "deal_rooms" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_deal_rooms_amended_from" ON "deal_rooms" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_distributors_country" ON "distributor_profiles" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_distributors_org" ON "distributor_profiles" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_distributors_verification" ON "distributor_profiles" USING btree ("verification_status");--> statement-breakpoint
CREATE INDEX "idx_matches_deal" ON "matches" USING btree ("deal_opportunity_id");--> statement-breakpoint
CREATE INDEX "idx_matches_distributor" ON "matches" USING btree ("distributor_profile_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_matches_unique_pair" ON "matches" USING btree ("deal_opportunity_id","distributor_profile_id");--> statement-breakpoint
CREATE INDEX "idx_field_agents_user" ON "field_agents" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_field_agents_country" ON "field_agents" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_field_agents_status" ON "field_agents" USING btree ("status");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_field_assign_unique" ON "field_campaign_assignments" USING btree ("field_campaign_id","field_agent_id");--> statement-breakpoint
CREATE INDEX "idx_field_assign_agent" ON "field_campaign_assignments" USING btree ("field_agent_id");--> statement-breakpoint
CREATE INDEX "idx_field_assign_supervisor" ON "field_campaign_assignments" USING btree ("supervisor_user_id");--> statement-breakpoint
CREATE INDEX "idx_field_assign_currency" ON "field_campaign_assignments" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_project" ON "field_campaigns" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_country" ON "field_campaigns" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_status" ON "field_campaigns" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_doc_status" ON "field_campaigns" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_submitted_by" ON "field_campaigns" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_cancelled_by" ON "field_campaigns" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_deleted_by" ON "field_campaigns" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_field_campaigns_amended_from" ON "field_campaigns" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_submission" ON "field_quality_audits" USING btree ("field_submission_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_auditor" ON "field_quality_audits" USING btree ("auditor_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_status" ON "field_quality_audits" USING btree ("audit_status");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_doc_status" ON "field_quality_audits" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_submitted_by" ON "field_quality_audits" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_cancelled_by" ON "field_quality_audits" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_deleted_by" ON "field_quality_audits" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_quality_audits_amended_from" ON "field_quality_audits" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_field_submissions_campaign" ON "field_submissions" USING btree ("field_campaign_id");--> statement-breakpoint
CREATE INDEX "idx_field_submissions_agent" ON "field_submissions" USING btree ("field_agent_id");--> statement-breakpoint
CREATE INDEX "idx_field_submissions_response" ON "field_submissions" USING btree ("survey_response_id");--> statement-breakpoint
CREATE INDEX "idx_blog_comments_post" ON "blog_comments" USING btree ("post_id");--> statement-breakpoint
CREATE INDEX "idx_blog_comments_parent" ON "blog_comments" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "idx_blog_comments_user" ON "blog_comments" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_blog_comments_moderator" ON "blog_comments" USING btree ("moderated_by_id");--> statement-breakpoint
CREATE INDEX "idx_blog_comments_status" ON "blog_comments" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_blog_post_tags_tag" ON "blog_post_tags" USING btree ("tag_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_author" ON "blog_posts" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_category" ON "blog_posts" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_corridor" ON "blog_posts" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_country" ON "blog_posts" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_status_pub" ON "blog_posts" USING btree ("status","published_at");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_featured" ON "blog_posts" USING btree ("is_featured");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_doc_status" ON "blog_posts" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_submitted_by" ON "blog_posts" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_cancelled_by" ON "blog_posts" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_deleted_by" ON "blog_posts" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_blog_posts_amended_from" ON "blog_posts" USING btree ("amended_from_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_blog_reactions_unique" ON "blog_reactions" USING btree ("post_id","user_id","reaction_type");--> statement-breakpoint
CREATE INDEX "idx_blog_reactions_user" ON "blog_reactions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_content_categories_parent" ON "content_categories" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "idx_content_categories_filter" ON "content_categories" USING btree ("filter_code");--> statement-breakpoint
CREATE INDEX "idx_content_categories_scope" ON "content_categories" USING btree ("scope");--> statement-breakpoint
CREATE INDEX "idx_editorial_authors_user" ON "editorial_authors" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_editorial_authors_active" ON "editorial_authors" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_newsletter_user" ON "newsletter_subscribers" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_newsletter_status" ON "newsletter_subscribers" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_briefs_corridor" ON "research_briefs" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_briefs_status" ON "research_briefs" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_briefs_doc_status" ON "research_briefs" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_briefs_submitted_by" ON "research_briefs" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_briefs_cancelled_by" ON "research_briefs" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_briefs_deleted_by" ON "research_briefs" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_briefs_amended_from" ON "research_briefs" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_reports_category" ON "research_reports" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "idx_reports_corridor" ON "research_reports" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_reports_country" ON "research_reports" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_reports_currency" ON "research_reports" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_reports_project" ON "research_reports" USING btree ("source_project_id");--> statement-breakpoint
CREATE INDEX "idx_reports_author" ON "research_reports" USING btree ("author_id");--> statement-breakpoint
CREATE INDEX "idx_reports_status_pub" ON "research_reports" USING btree ("status","published_at");--> statement-breakpoint
CREATE INDEX "idx_reports_access_tier" ON "research_reports" USING btree ("access_tier");--> statement-breakpoint
CREATE INDEX "idx_reports_doc_status" ON "research_reports" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_reports_submitted_by" ON "research_reports" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_reports_cancelled_by" ON "research_reports" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_reports_deleted_by" ON "research_reports" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_reports_amended_from" ON "research_reports" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_auction_bids_auction" ON "auction_bids" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "idx_auction_bids_user" ON "auction_bids" USING btree ("bidder_user_id");--> statement-breakpoint
CREATE INDEX "idx_auction_bids_org" ON "auction_bids" USING btree ("bidder_organization_id");--> statement-breakpoint
CREATE INDEX "idx_auction_bids_amount" ON "auction_bids" USING btree ("auction_id","bid_amount");--> statement-breakpoint
CREATE INDEX "idx_auctions_product" ON "auctions" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_variant" ON "auctions" USING btree ("variant_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_vendor" ON "auctions" USING btree ("vendor_store_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_currency" ON "auctions" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_auctions_status_ends" ON "auctions" USING btree ("status","ends_at");--> statement-breakpoint
CREATE INDEX "idx_auctions_doc_status" ON "auctions" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_auctions_submitted_by" ON "auctions" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_cancelled_by" ON "auctions" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_deleted_by" ON "auctions" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_auctions_amended_from" ON "auctions" USING btree ("amended_from_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_cart_items_unique" ON "cart_items" USING btree ("cart_id","variant_id");--> statement-breakpoint
CREATE INDEX "idx_cart_items_variant" ON "cart_items" USING btree ("variant_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_vendor" ON "catalog_products" USING btree ("vendor_store_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_category" ON "catalog_products" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_tested" ON "catalog_products" USING btree ("tested_product_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_report" ON "catalog_products" USING btree ("research_report_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_country" ON "catalog_products" USING btree ("origin_country_id");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_kind_status" ON "catalog_products" USING btree ("product_kind","status");--> statement-breakpoint
CREATE INDEX "idx_catalog_products_featured" ON "catalog_products" USING btree ("is_featured");--> statement-breakpoint
CREATE INDEX "idx_commercial_metrics_product" ON "commercialization_metrics" USING btree ("tested_product_id");--> statement-breakpoint
CREATE INDEX "idx_commercial_metrics_country" ON "commercialization_metrics" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_comm_order_items_order" ON "commercialization_order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_comm_order_items_listing" ON "commercialization_order_items" USING btree ("listing_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_buyer" ON "commercialization_orders" USING btree ("buyer_user_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_country" ON "commercialization_orders" USING btree ("destination_country_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_currency" ON "commercialization_orders" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_payment" ON "commercialization_orders" USING btree ("payment_status");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_doc_status" ON "commercialization_orders" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_submitted_by" ON "commercialization_orders" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_cancelled_by" ON "commercialization_orders" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_deleted_by" ON "commercialization_orders" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_comm_orders_amended_from" ON "commercialization_orders" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_coupons_vendor" ON "coupons" USING btree ("vendor_store_id");--> statement-breakpoint
CREATE INDEX "idx_coupons_currency" ON "coupons" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_coupons_active" ON "coupons" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_entitlements_user" ON "digital_entitlements" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_entitlements_org" ON "digital_entitlements" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_entitlements_order_item" ON "digital_entitlements" USING btree ("order_item_id");--> statement-breakpoint
CREATE INDEX "idx_entitlements_report" ON "digital_entitlements" USING btree ("research_report_id");--> statement-breakpoint
CREATE INDEX "idx_entitlements_product" ON "digital_entitlements" USING btree ("catalog_product_id");--> statement-breakpoint
CREATE INDEX "idx_market_listings_product" ON "market_listings" USING btree ("tested_product_id");--> statement-breakpoint
CREATE INDEX "idx_market_listings_country" ON "market_listings" USING btree ("target_country_id");--> statement-breakpoint
CREATE INDEX "idx_market_listings_currency" ON "market_listings" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_market_listings_status" ON "market_listings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_mkt_categories_parent" ON "marketplace_categories" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "idx_mkt_categories_kind" ON "marketplace_categories" USING btree ("product_kind");--> statement-breakpoint
CREATE INDEX "idx_order_items_order" ON "order_items" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_order_items_vendor" ON "order_items" USING btree ("vendor_store_id");--> statement-breakpoint
CREATE INDEX "idx_order_items_product" ON "order_items" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_order_items_variant" ON "order_items" USING btree ("variant_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_order" ON "order_shipments" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_vendor" ON "order_shipments" USING btree ("vendor_store_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_tracking" ON "order_shipments" USING btree ("tracking_number");--> statement-breakpoint
CREATE INDEX "idx_shipments_doc_status" ON "order_shipments" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_shipments_submitted_by" ON "order_shipments" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_cancelled_by" ON "order_shipments" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_deleted_by" ON "order_shipments" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_shipments_amended_from" ON "order_shipments" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_orders_buyer_user" ON "orders" USING btree ("buyer_user_id");--> statement-breakpoint
CREATE INDEX "idx_orders_buyer_org" ON "orders" USING btree ("buyer_organization_id");--> statement-breakpoint
CREATE INDEX "idx_orders_shipping_addr" ON "orders" USING btree ("shipping_address_id");--> statement-breakpoint
CREATE INDEX "idx_orders_coupon" ON "orders" USING btree ("coupon_id");--> statement-breakpoint
CREATE INDEX "idx_orders_currency" ON "orders" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_orders_status" ON "orders" USING btree ("order_status","payment_status");--> statement-breakpoint
CREATE INDEX "idx_orders_created" ON "orders" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_orders_doc_status" ON "orders" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_orders_submitted_by" ON "orders" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_orders_cancelled_by" ON "orders" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_orders_deleted_by" ON "orders" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_orders_amended_from" ON "orders" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_product_reviews_product" ON "product_reviews" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_product_reviews_user" ON "product_reviews" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_product_reviews_order_item" ON "product_reviews" USING btree ("order_item_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_product_reviews_unique_user" ON "product_reviews" USING btree ("product_id","user_id");--> statement-breakpoint
CREATE INDEX "idx_product_variants_product" ON "product_variants" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_product_variants_currency" ON "product_variants" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_product_variants_active" ON "product_variants" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_shipping_addr_user" ON "shipping_addresses" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_shipping_addr_org" ON "shipping_addresses" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_shipping_addr_country" ON "shipping_addresses" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_shipping_addr_region" ON "shipping_addresses" USING btree ("region_id");--> statement-breakpoint
CREATE INDEX "idx_shopping_carts_user" ON "shopping_carts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_shopping_carts_org" ON "shopping_carts" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_shopping_carts_currency" ON "shopping_carts" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_tested_products_org" ON "tested_products" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_tested_products_country" ON "tested_products" USING btree ("origin_country_id");--> statement-breakpoint
CREATE INDEX "idx_tested_products_status" ON "tested_products" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_tested_products_category" ON "tested_products" USING btree ("category");--> statement-breakpoint
CREATE INDEX "idx_vendor_stores_org" ON "vendor_stores" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_vendor_stores_owner" ON "vendor_stores" USING btree ("owner_user_id");--> statement-breakpoint
CREATE INDEX "idx_vendor_stores_country" ON "vendor_stores" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_vendor_stores_corridor" ON "vendor_stores" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_vendor_stores_status" ON "vendor_stores" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_escrow_order" ON "escrow_accounts" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_auction" ON "escrow_accounts" USING btree ("auction_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_deal_room" ON "escrow_accounts" USING btree ("deal_room_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_buyer_org" ON "escrow_accounts" USING btree ("buyer_organization_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_seller_org" ON "escrow_accounts" USING btree ("seller_organization_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_currency" ON "escrow_accounts" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_escrow_status" ON "escrow_accounts" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_escrow_doc_status" ON "escrow_accounts" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_escrow_submitted_by" ON "escrow_accounts" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_cancelled_by" ON "escrow_accounts" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_deleted_by" ON "escrow_accounts" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_escrow_amended_from" ON "escrow_accounts" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_org" ON "invoices" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_user" ON "invoices" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_order" ON "invoices" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_sub" ON "invoices" USING btree ("subscription_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_currency" ON "invoices" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_invoices_status" ON "invoices" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_invoices_doc_status" ON "invoices" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_invoices_submitted_by" ON "invoices" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_cancelled_by" ON "invoices" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_deleted_by" ON "invoices" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_invoices_amended_from" ON "invoices" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_org" ON "organization_subscriptions" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_plan" ON "organization_subscriptions" USING btree ("plan_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_status" ON "organization_subscriptions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_org_subs_doc_status" ON "organization_subscriptions" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_org_subs_submitted_by" ON "organization_subscriptions" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_cancelled_by" ON "organization_subscriptions" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_deleted_by" ON "organization_subscriptions" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_org_subs_amended_from" ON "organization_subscriptions" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_order" ON "payment_transactions" USING btree ("order_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_sub" ON "payment_transactions" USING btree ("subscription_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_deal_room" ON "payment_transactions" USING btree ("deal_room_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_payer" ON "payment_transactions" USING btree ("payer_user_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_org" ON "payment_transactions" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_currency" ON "payment_transactions" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_status" ON "payment_transactions" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_doc_status" ON "payment_transactions" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_submitted_by" ON "payment_transactions" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_cancelled_by" ON "payment_transactions" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_deleted_by" ON "payment_transactions" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_payment_tx_amended_from" ON "payment_transactions" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_sub_plans_currency" ON "subscription_plans" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_sub_plans_tier" ON "subscription_plans" USING btree ("tier");--> statement-breakpoint
CREATE INDEX "idx_sub_plans_active" ON "subscription_plans" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_inquiries_status" ON "consultation_inquiries" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_inquiries_objective" ON "consultation_inquiries" USING btree ("objective");--> statement-breakpoint
CREATE INDEX "idx_inquiries_country" ON "consultation_inquiries" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_assigned_lead" ON "consultation_inquiries" USING btree ("assigned_lead_user_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_converted_org" ON "consultation_inquiries" USING btree ("converted_organization_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_converted_project" ON "consultation_inquiries" USING btree ("converted_project_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_created" ON "consultation_inquiries" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_inquiries_doc_status" ON "consultation_inquiries" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_inquiries_submitted_by" ON "consultation_inquiries" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_cancelled_by" ON "consultation_inquiries" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_deleted_by" ON "consultation_inquiries" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_inquiries_amended_from" ON "consultation_inquiries" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_job_apps_posting" ON "job_applications" USING btree ("job_posting_id");--> statement-breakpoint
CREATE INDEX "idx_job_apps_applicant" ON "job_applications" USING btree ("applicant_user_id");--> statement-breakpoint
CREATE INDEX "idx_job_apps_country" ON "job_applications" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_job_apps_reviewer" ON "job_applications" USING btree ("reviewer_id");--> statement-breakpoint
CREATE INDEX "idx_job_apps_stage" ON "job_applications" USING btree ("stage");--> statement-breakpoint
CREATE INDEX "idx_jobs_status" ON "job_postings" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_jobs_type" ON "job_postings" USING btree ("employment_type");--> statement-breakpoint
CREATE INDEX "idx_jobs_country" ON "job_postings" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_jobs_corridor" ON "job_postings" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_jobs_doc_status" ON "job_postings" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_jobs_submitted_by" ON "job_postings" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_jobs_cancelled_by" ON "job_postings" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_jobs_deleted_by" ON "job_postings" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_jobs_amended_from" ON "job_postings" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_notifications_user_unread" ON "notifications" USING btree ("user_id","is_read");--> statement-breakpoint
CREATE INDEX "idx_notifications_org" ON "notifications" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_notifications_created" ON "notifications" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_webhook_deliveries_endpoint" ON "webhook_deliveries" USING btree ("endpoint_id");--> statement-breakpoint
CREATE INDEX "idx_webhook_deliveries_event" ON "webhook_deliveries" USING btree ("event_type");--> statement-breakpoint
CREATE INDEX "idx_webhook_deliveries_delivered" ON "webhook_deliveries" USING btree ("delivered_at");--> statement-breakpoint
CREATE INDEX "idx_webhooks_org" ON "webhook_endpoints" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_webhooks_active" ON "webhook_endpoints" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_announcements_department" ON "announcements" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_announcements_author" ON "announcements" USING btree ("author_user_id");--> statement-breakpoint
CREATE INDEX "idx_announcements_audience" ON "announcements" USING btree ("audience","is_pinned");--> statement-breakpoint
CREATE INDEX "idx_announcements_doc_status" ON "announcements" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_announcements_submitted_by" ON "announcements" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_announcements_cancelled_by" ON "announcements" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_announcements_deleted_by" ON "announcements" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_announcements_amended_from" ON "announcements" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_departments_parent" ON "departments" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "idx_departments_head" ON "departments" USING btree ("head_user_id");--> statement-breakpoint
CREATE INDEX "idx_departments_corridor" ON "departments" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_departments_active" ON "departments" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_profile" ON "volunteer_hours_logs" USING btree ("workforce_profile_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_department" ON "volunteer_hours_logs" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_approver" ON "volunteer_hours_logs" USING btree ("approver_user_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_currency" ON "volunteer_hours_logs" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_work_date" ON "volunteer_hours_logs" USING btree ("work_date");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_doc_status" ON "volunteer_hours_logs" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_submitted_by" ON "volunteer_hours_logs" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_cancelled_by" ON "volunteer_hours_logs" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_deleted_by" ON "volunteer_hours_logs" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_vol_logs_amended_from" ON "volunteer_hours_logs" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_type" ON "workforce_profiles" USING btree ("worker_type");--> statement-breakpoint
CREATE INDEX "idx_workforce_department" ON "workforce_profiles" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_manager" ON "workforce_profiles" USING btree ("manager_user_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_country" ON "workforce_profiles" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_corridor" ON "workforce_profiles" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_currency" ON "workforce_profiles" USING btree ("currency_code");--> statement-breakpoint
CREATE INDEX "idx_workforce_source_app" ON "workforce_profiles" USING btree ("source_application_id");--> statement-breakpoint
CREATE INDEX "idx_workforce_availability" ON "workforce_profiles" USING btree ("availability_status");--> statement-breakpoint
CREATE INDEX "idx_paper_citations_paper" ON "research_paper_citations" USING btree ("paper_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_paper_citations_unique_key" ON "research_paper_citations" USING btree ("paper_id","citation_key");--> statement-breakpoint
CREATE INDEX "idx_paper_citations_survey" ON "research_paper_citations" USING btree ("linked_survey_id");--> statement-breakpoint
CREATE INDEX "idx_paper_citations_report" ON "research_paper_citations" USING btree ("linked_report_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_paper_collab_unique" ON "research_paper_collaborators" USING btree ("paper_id","user_id");--> statement-breakpoint
CREATE INDEX "idx_paper_collab_user" ON "research_paper_collaborators" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_paper_collab_invited_by" ON "research_paper_collaborators" USING btree ("invited_by_id");--> statement-breakpoint
CREATE INDEX "idx_paper_comments_paper" ON "research_paper_comments" USING btree ("paper_id");--> statement-breakpoint
CREATE INDEX "idx_paper_comments_parent" ON "research_paper_comments" USING btree ("parent_id");--> statement-breakpoint
CREATE INDEX "idx_paper_comments_author" ON "research_paper_comments" USING btree ("author_user_id");--> statement-breakpoint
CREATE INDEX "idx_paper_comments_resolved_by" ON "research_paper_comments" USING btree ("resolved_by_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_paper" ON "research_paper_reviews" USING btree ("paper_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_version" ON "research_paper_reviews" USING btree ("version_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_reviewer" ON "research_paper_reviews" USING btree ("reviewer_user_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_doc_status" ON "research_paper_reviews" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_submitted_by" ON "research_paper_reviews" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_cancelled_by" ON "research_paper_reviews" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_deleted_by" ON "research_paper_reviews" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_paper_reviews_amended_from" ON "research_paper_reviews" USING btree ("amended_from_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_paper_versions_unique" ON "research_paper_versions" USING btree ("paper_id","version_number");--> statement-breakpoint
CREATE INDEX "idx_paper_versions_created_by" ON "research_paper_versions" USING btree ("created_by_id");--> statement-breakpoint
CREATE INDEX "idx_papers_project" ON "research_papers" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_papers_department" ON "research_papers" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_papers_corridor" ON "research_papers" USING btree ("corridor_id");--> statement-breakpoint
CREATE INDEX "idx_papers_country" ON "research_papers" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_papers_lead_author" ON "research_papers" USING btree ("lead_author_user_id");--> statement-breakpoint
CREATE INDEX "idx_papers_linked_report" ON "research_papers" USING btree ("linked_report_id");--> statement-breakpoint
CREATE INDEX "idx_papers_stage" ON "research_papers" USING btree ("workflow_stage");--> statement-breakpoint
CREATE INDEX "idx_papers_doc_status" ON "research_papers" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_papers_submitted_by" ON "research_papers" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_papers_cancelled_by" ON "research_papers" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_papers_deleted_by" ON "research_papers" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_papers_amended_from" ON "research_papers" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_tasks_department" ON "workspace_tasks" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_tasks_project" ON "workspace_tasks" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_tasks_paper" ON "workspace_tasks" USING btree ("paper_id");--> statement-breakpoint
CREATE INDEX "idx_tasks_assignee_status" ON "workspace_tasks" USING btree ("assignee_user_id","status");--> statement-breakpoint
CREATE INDEX "idx_tasks_reporter" ON "workspace_tasks" USING btree ("reporter_user_id");--> statement-breakpoint
CREATE INDEX "idx_tasks_due" ON "workspace_tasks" USING btree ("due_at");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_conv_participants_unique" ON "conversation_participants" USING btree ("conversation_id","user_id");--> statement-breakpoint
CREATE INDEX "idx_conv_participants_user" ON "conversation_participants" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_type" ON "conversations" USING btree ("conversation_type");--> statement-breakpoint
CREATE INDEX "idx_conversations_org" ON "conversations" USING btree ("organization_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_dept" ON "conversations" USING btree ("department_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_project" ON "conversations" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_paper" ON "conversations" USING btree ("paper_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_created_by" ON "conversations" USING btree ("created_by_id");--> statement-breakpoint
CREATE INDEX "idx_conversations_last_msg" ON "conversations" USING btree ("last_message_at");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_msg_reactions_unique" ON "message_reactions" USING btree ("message_id","user_id","emoji");--> statement-breakpoint
CREATE INDEX "idx_msg_reactions_user" ON "message_reactions" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_messages_conv_created" ON "messages" USING btree ("conversation_id","created_at");--> statement-breakpoint
CREATE INDEX "idx_messages_sender" ON "messages" USING btree ("sender_user_id");--> statement-breakpoint
CREATE INDEX "idx_messages_reply_to" ON "messages" USING btree ("reply_to_message_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_notif_prefs_unique" ON "notification_preferences" USING btree ("user_id","category","channel");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_project" ON "consent_forms" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_survey" ON "consent_forms" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_ethics" ON "consent_forms" USING btree ("ethics_approval_id");--> statement-breakpoint
CREATE UNIQUE INDEX "idx_consent_forms_unique_ver" ON "consent_forms" USING btree ("project_id","language_code","version_number");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_doc_status" ON "consent_forms" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_submitted_by" ON "consent_forms" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_cancelled_by" ON "consent_forms" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_deleted_by" ON "consent_forms" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_consent_forms_amended_from" ON "consent_forms" USING btree ("amended_from_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_form" ON "consent_records" USING btree ("consent_form_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_project" ON "consent_records" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_survey" ON "consent_records" USING btree ("survey_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_respondent" ON "consent_records" USING btree ("respondent_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_user" ON "consent_records" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_agent" ON "consent_records" USING btree ("field_agent_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_proof" ON "consent_records" USING btree ("proof_attachment_id");--> statement-breakpoint
CREATE INDEX "idx_consent_records_status" ON "consent_records" USING btree ("consent_status");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_project" ON "ethics_approvals" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_country" ON "ethics_approvals" USING btree ("country_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_jurisdiction" ON "ethics_approvals" USING btree ("jurisdiction_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_pi" ON "ethics_approvals" USING btree ("principal_investigator_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_officer" ON "ethics_approvals" USING btree ("ethics_officer_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_status" ON "ethics_approvals" USING btree ("approval_status");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_doc_status" ON "ethics_approvals" USING btree ("doc_status");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_submitted_by" ON "ethics_approvals" USING btree ("submitted_by_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_cancelled_by" ON "ethics_approvals" USING btree ("cancelled_by_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_deleted_by" ON "ethics_approvals" USING btree ("deleted_by_id");--> statement-breakpoint
CREATE INDEX "idx_ethics_approvals_amended_from" ON "ethics_approvals" USING btree ("amended_from_id");