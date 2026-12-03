/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: B2B INTERMEDIATION & DEAL ROOM (`intermediation.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers Pillar 3 (**The Deal Room** & **Stratum Consulting**): converts
 *   research-validated market opportunities into executed bilateral trade and
 *   distribution partnerships under legally auditable NDAs and due diligence.
 *
 * WHY WE NEED THIS MODULE:
 *   - Cross-border market entry across Africa and Asia-Africa corridors fails
 *     when brands rely on unvetted middlemen. Stratum's Intermediation Desk
 *     audits local distributors (`distributor_profiles`), runs AI-assisted
 *     matchmaking (`matches`), and opens confidential NDA-gated `deal_rooms`
 *     with encrypted document vaults (`deal_documents`) and auditable message
 *     threads (`deal_room_messages`).
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `deal_opportunities` (Naming Series: `STR-OPP-.YYYY.-.#####`) — formal
 *       commercial entry mandate approved for matchmaking.
 *     * `deal_rooms`         (Naming Series: `STR-DLR-.YYYY.-.#####`) — legally
 *       binding bilateral negotiation room carrying Stratum commission terms;
 *       term changes after submission follow Cancel -> Amend lineage.
 *   - SUPPORTING TABLES (Non-Submittable):
 *     * `distributor_profiles`, `matches`, `deal_room_participants`,
 *       `deal_documents`, `deal_room_messages`.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  numeric,
  integer,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { countries, tradeCorridors } from "./geo";
import { marketInsights } from "./intelligence-graph";
import {
  dealDocCategoryEnum,
  dealRoomRoleEnum,
  dealRoomStatusEnum,
  dealStageEnum,
  distributorVerificationEnum,
  matchStatusEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Deal Opportunities (`deal_opportunities`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Commercial market-entry or cross-border sourcing mandate originated
 *       by an enterprise client (often directly from a `market_insight`).
 * WHY:  Tracks deal pipeline stage, estimated value, and target country/corridor
 *       before matching against audited local distributors.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `DEAL_OPPORTUNITY` -> `STR-OPP-.YYYY.-.#####` (stored in `docCode`).
 */
export const dealOpportunities = pgTable(
  "deal_opportunities",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-OPP-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    ownerOrganizationId: text("owner_organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    targetCountryId: uuid("target_country_id")
      .references(() => countries.id)
      .notNull(),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    /** Direct bridge from empirical research intelligence into commercial execution. */
    sourceInsightId: uuid("source_insight_id").references(
      () => marketInsights.id,
      { onDelete: "set null" }
    ),
    title: text("title").notNull(),
    sector: text("sector").notNull(),
    stage: dealStageEnum("stage").default("DISCOVERY").notNull(),
    estimatedDealValueUsd: numeric("estimated_deal_value_usd", {
      precision: 16,
      scale: 2,
    }),
    opportunityDetails: jsonb("opportunity_details")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => dealOpportunities.id,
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
    index("idx_deals_owner").on(table.ownerOrganizationId),
    index("idx_deals_country").on(table.targetCountryId),
    index("idx_deals_corridor").on(table.corridorId),
    index("idx_deals_source_insight").on(table.sourceInsightId),
    index("idx_deals_stage").on(table.stage),
    ...submittableLifecycleIndexes("deals", table),
  ]
);

/**
 * Distributor Profiles (`distributor_profiles`)
 *
 * WHAT: On-the-ground vetted distributors, importers, and cold-chain logistics partners.
 * WHY:  Stores audited warehouse capacity, cold-chain capability, regulatory
 *       certifications (e.g. NAFDAC, KEBS, WHO-GDP), and turnover so AI matchmaking
 *       only recommends capable counterparties.
 */
export const distributorProfiles = pgTable(
  "distributor_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    coverageRegions: jsonb("coverage_regions").$type<string[]>().default([]).notNull(),
    warehouseCapacitySqFt: integer("warehouse_capacity_sq_ft"),
    hasColdChain: boolean("has_cold_chain").default(false).notNull(),
    annualTurnoverUsd: numeric("annual_turnover_usd", { precision: 16, scale: 2 }),
    exclusiveBrandsCount: integer("exclusive_brands_count").default(0).notNull(),
    verificationStatus: distributorVerificationEnum("verification_status")
      .default("UNVERIFIED")
      .notNull(),
    complianceCertifications: jsonb("compliance_certifications")
      .$type<string[]>()
      .default([])
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_distributors_country").on(table.countryId),
    index("idx_distributors_org").on(table.organizationId),
    index("idx_distributors_verification").on(table.verificationStatus),
  ]
);

/**
 * Matches (`matches`)
 *
 * WHAT: AI-scored pairings between a `deal_opportunity` and vetted `distributor_profiles`.
 * WHY:  Records transparent match rationale and bilateral introduction consent
 *       before disclosing confidential identities inside a Deal Room.
 */
export const matches = pgTable(
  "matches",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    dealOpportunityId: uuid("deal_opportunity_id")
      .references(() => dealOpportunities.id, { onDelete: "cascade" })
      .notNull(),
    distributorProfileId: uuid("distributor_profile_id")
      .references(() => distributorProfiles.id, { onDelete: "cascade" })
      .notNull(),
    matchScore: numeric("match_score", { precision: 5, scale: 4 }).notNull(),
    rationale: jsonb("rationale").$type<string[]>().default([]).notNull(),
    status: matchStatusEnum("status").default("AI_SUGGESTED").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_matches_deal").on(table.dealOpportunityId),
    index("idx_matches_distributor").on(table.distributorProfileId),
    uniqueIndex("idx_matches_unique_pair").on(
      table.dealOpportunityId,
      table.distributorProfileId
    ),
  ]
);

/**
 * Deal Rooms (`deal_rooms`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Confidential bilateral transaction workspace linking a host brand and
 *       a vetted regional partner, governed by mutual NDA & Stratum brokerage fees.
 * WHY:  Commercial terms (`dealValueUsd`, `stratumCommissionPct`) and escrow
 *       linkages require strict auditability—submitting locks the executed terms,
 *       while renegotiations produce a Cancelled + Amended revision trail.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `DEAL_ROOM` -> `STR-DLR-.YYYY.-.#####` (stored in `docCode`).
 */
export const dealRooms = pgTable(
  "deal_rooms",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-DLR-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    dealOpportunityId: uuid("deal_opportunity_id")
      .references(() => dealOpportunities.id, { onDelete: "cascade" })
      .notNull(),
    hostOrganizationId: text("host_organization_id")
      .references(() => organizations.id)
      .notNull(),
    partnerOrganizationId: text("partner_organization_id")
      .references(() => organizations.id)
      .notNull(),
    roomStatus: dealRoomStatusEnum("room_status").default("NDA_PENDING").notNull(),
    /** Stratum intermediation brokerage fee percentage on executed transaction value. */
    stratumCommissionPct: numeric("stratum_commission_pct", {
      precision: 4,
      scale: 2,
    })
      .default("3.00")
      .notNull(),
    dealValueUsd: numeric("deal_value_usd", { precision: 16, scale: 2 }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => dealRooms.id,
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
    index("idx_deal_rooms_opportunity").on(table.dealOpportunityId),
    index("idx_deal_rooms_host").on(table.hostOrganizationId),
    index("idx_deal_rooms_partner").on(table.partnerOrganizationId),
    index("idx_deal_rooms_status").on(table.roomStatus),
    ...submittableLifecycleIndexes("deal_rooms", table),
  ]
);

/**
 * Deal Room Participants (`deal_room_participants`)
 *
 * WHAT: Authorized individuals inside a Deal Room with cryptographic NDA proof.
 * WHY:  Enforces strict counterparty confidentiality—Hono middleware blocks
 *       access to `deal_documents` until `ndaSignedAt IS NOT NULL`.
 */
export const dealRoomParticipants = pgTable(
  "deal_room_participants",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    dealRoomId: uuid("deal_room_id")
      .references(() => dealRooms.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    organizationId: text("organization_id")
      .references(() => organizations.id)
      .notNull(),
    role: dealRoomRoleEnum("role").default("COMMERCIAL_LEAD").notNull(),
    ndaSignedAt: timestamp("nda_signed_at", { withTimezone: true }),
    /** SHA-256 hash of the exact NDA text accepted by this participant. */
    ndaDocumentHash: text("nda_document_hash"),
    ndaSignedIp: text("nda_signed_ip"),
    joinedAt: timestamp("joined_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_deal_participants_room_user").on(
      table.dealRoomId,
      table.userId
    ),
    index("idx_deal_participants_user").on(table.userId),
    index("idx_deal_participants_org").on(table.organizationId),
  ]
);

/**
 * Deal Documents (`deal_documents`)
 *
 * WHAT: Confidential due-diligence files (NDAs, factory audits, term sheets).
 * WHY:  Tracks SHA-256 file integrity checksums and private Supabase Storage
 *       paths for legal defensibility during bilateral negotiations.
 */
export const dealDocuments = pgTable(
  "deal_documents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    dealRoomId: uuid("deal_room_id")
      .references(() => dealRooms.id, { onDelete: "cascade" })
      .notNull(),
    uploaderId: text("uploader_id")
      .references(() => users.id)
      .notNull(),
    title: text("title").notNull(),
    category: dealDocCategoryEnum("category").notNull(),
    fileUrl: text("file_url").notNull(),
    fileSizeBytes: integer("file_size_bytes"),
    checksumSha256: text("checksum_sha256"),
    isConfidential: boolean("is_confidential").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_deal_docs_room").on(table.dealRoomId),
    index("idx_deal_docs_uploader").on(table.uploaderId),
  ]
);

/**
 * Deal Room Messages (`deal_room_messages`)
 *
 * WHAT: Immutable bilateral communication thread & system milestone log inside a Deal Room.
 * WHY:  Keeps commercial negotiations auditable on-platform rather than scattered across emails.
 */
export const dealRoomMessages = pgTable(
  "deal_room_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    dealRoomId: uuid("deal_room_id")
      .references(() => dealRooms.id, { onDelete: "cascade" })
      .notNull(),
    senderUserId: text("sender_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    body: text("body").notNull(),
    attachmentDocId: uuid("attachment_doc_id").references(() => dealDocuments.id, {
      onDelete: "set null",
    }),
    isSystemEvent: boolean("is_system_event").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_deal_messages_room").on(table.dealRoomId),
    index("idx_deal_messages_sender").on(table.senderUserId),
    index("idx_deal_messages_attachment").on(table.attachmentDocId),
    index("idx_deal_messages_created").on(table.dealRoomId, table.createdAt),
  ]
);
