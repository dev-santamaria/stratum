/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: STRATUM POLLS ENGINE (`polls.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Dedicated public, embeddable, and longitudinal opinion polling engine
 *   backing the **Stratum Polls** pillar (`/portfolio#stratum-polls`).
 *
 * WHY WE NEED THIS MODULE SEPARATE FROM `research.ts`:
 *   - Enterprise `surveys` require a parent `research_project`, multi-page skip
 *     logic, and panel invitations—too heavy for rapid public opinion polls,
 *     newsroom embeds, WhatsApp/SMS pulse checks, and high-concurrency live
 *     voting widgets.
 *   - `polls.ts` optimizes for fast public voting, anti-duplicate device
 *     fingerprinting (`voterFingerprintHash`), real-time cached tallies
 *     (`voteCount`, `weightedPct`), and multi-wave longitudinal tracking
 *     (`poll_series`).
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENT:
 *     * `polls` (Naming Series: `STR-POL-.YYYY.-.#####`) — drafting, editorial/
 *       statistical review (`DRAFT`), locking & publishing (`SUBMITTED`), and
 *       retracting/correcting (`CANCELLED -> AMENDED`).
 *   - SUPPORTING TABLES (Non-Submittable):
 *     * `poll_series` (grouping), `poll_options` (child choices), `poll_votes`
 *       (high-volume append-only ballots).
 * ============================================================================
 */

import {
  pgTable,
  text,
  boolean,
  integer,
  numeric,
  timestamp,
  jsonb,
  uuid,
  varchar,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { countries, regions, tradeCorridors } from "./geo";
import { respondents } from "./research";
import {
  pollStatusEnum,
  pollTypeEnum,
  pollVisibilityEnum,
  voteChannelEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Poll Series (`poll_series`)
 *
 * WHAT: Longitudinal container grouping recurring polling waves (e.g. "East
 *       Africa Consumer & Retail Pulse — Wave 1, Wave 2, Wave 3").
 * WHY:  Enables time-series trend charts comparing identical public questions
 *       across months or quarters.
 */
export const pollSeries = pgTable(
  "poll_series",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Null for Stratum public institutional trackers; set for client-sponsored trackers. */
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    description: text("description"),
    cadence: text("cadence").default("MONTHLY").notNull(), // 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'AD_HOC'
    isPublic: boolean("is_public").default(true).notNull(),
    createdById: text("created_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_poll_series_org").on(table.organizationId),
    index("idx_poll_series_corridor").on(table.corridorId),
    index("idx_poll_series_created_by").on(table.createdById),
  ]
);

/**
 * Polls (`polls`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Individual public, embeddable, or panel-gated opinion poll instrument.
 * WHY:  Supports both open community pulse polls and statistically weighted
 *       national polls with margin-of-error annotations and embed theming.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `POLL` -> `STR-POL-.YYYY.-.#####` (stored in `docCode`).
 */
export const polls = pgTable(
  "polls",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-POL-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    seriesId: uuid("series_id").references(() => pollSeries.id, {
      onDelete: "set null",
    }),
    waveNumber: integer("wave_number"),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    authorId: text("author_id").references(() => users.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    questionText: text("question_text").notNull(),
    description: text("description"),
    pollType: pollTypeEnum("poll_type").default("SINGLE_CHOICE").notNull(),
    visibility: pollVisibilityEnum("visibility").default("PUBLIC").notNull(),
    /** Operational broadcast state (DRAFT, SCHEDULED, LIVE, CLOSED, ARCHIVED). */
    status: pollStatusEnum("status").default("DRAFT").notNull(),
    allowAnonymous: boolean("allow_anonymous").default(true).notNull(),
    requireVerification: boolean("require_verification").default(false).notNull(),
    showResultsBeforeVote: boolean("show_results_before_vote")
      .default(false)
      .notNull(),
    showLiveResults: boolean("show_live_results").default(true).notNull(),
    maxSelections: integer("max_selections").default(1).notNull(),
    /** Methodological disclosure displayed beneath charts (e.g. 'Weighted to KNBS urban/rural split'). */
    samplePowerNote: text("sample_power_note"),
    marginOfErrorPct: numeric("margin_of_error_pct", { precision: 4, scale: 2 }),
    /** Cached aggregate count incremented atomically on vote submission. */
    totalVotes: integer("total_votes").default(0).notNull(),
    embedConfig: jsonb("embed_config")
      .$type<{
        allowedDomains?: string[];
        theme?: "light" | "dark" | "auto";
        accentColor?: string;
        showBranding?: boolean;
      }>()
      .default({})
      .notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    opensAt: timestamp("opens_at", { withTimezone: true }),
    closesAt: timestamp("closes_at", { withTimezone: true }),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    /** Self-FK linking an amended poll back to a cancelled/retracted poll. */
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => polls.id,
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
    index("idx_polls_series").on(table.seriesId),
    index("idx_polls_org").on(table.organizationId),
    index("idx_polls_author").on(table.authorId),
    index("idx_polls_country").on(table.countryId),
    index("idx_polls_corridor").on(table.corridorId),
    index("idx_polls_status_vis").on(table.status, table.visibility),
    index("idx_polls_published").on(table.publishedAt),
    ...submittableLifecycleIndexes("polls", table),
  ]
);

/**
 * Poll Options (`poll_options`)
 *
 * WHAT: Ordered choices for a poll along with pre-aggregated raw & weighted tallies.
 * WHY:  Allows sub-millisecond poll result rendering without scanning millions
 *       of rows in `poll_votes` on every page load.
 */
export const pollOptions = pgTable(
  "poll_options",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    pollId: uuid("poll_id")
      .references(() => polls.id, { onDelete: "cascade" })
      .notNull(),
    orderIndex: integer("order_index").notNull(),
    label: text("label").notNull(),
    description: text("description"),
    imageUrl: text("image_url"),
    colorHex: varchar("color_hex", { length: 7 }),
    voteCount: integer("vote_count").default(0).notNull(),
    /** Post-stratification weighted share (0.00 - 100.00%). */
    weightedPct: numeric("weighted_pct", { precision: 5, scale: 2 })
      .default("0.00")
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_poll_options_poll").on(table.pollId),
    index("idx_poll_options_order").on(table.pollId, table.orderIndex),
  ]
);

/**
 * Poll Votes (`poll_votes`)
 *
 * WHAT: Individual ballot records capturing voter identity/fingerprint, channel,
 *       geographic origin, demographic snapshot, and post-stratification weight.
 * WHY:  Enforces duplicate-vote protection via unique indexes on `(pollId, optionId, userId)`
 *       and `(pollId, optionId, voterFingerprintHash)` while retaining full
 *       microdata for regional and demographic cross-tabulation.
 */
export const pollVotes = pgTable(
  "poll_votes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    pollId: uuid("poll_id")
      .references(() => polls.id, { onDelete: "cascade" })
      .notNull(),
    optionId: uuid("option_id")
      .references(() => pollOptions.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    respondentId: uuid("respondent_id").references(() => respondents.id, {
      onDelete: "set null",
    }),
    /** Salted SHA-256 device/cookie fingerprint preventing ballot stuffing on anonymous polls. */
    voterFingerprintHash: text("voter_fingerprint_hash"),
    ipHash: text("ip_hash"),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    regionId: uuid("region_id").references(() => regions.id, {
      onDelete: "set null",
    }),
    demographicSnapshot: jsonb("demographic_snapshot")
      .$type<{
        ageGroup?: string;
        gender?: string;
        settlementType?: string;
        incomeQuintile?: string;
      }>()
      .default({})
      .notNull(),
    /** Statistical post-stratification weight (> 0 enforced via DB CHECK constraint). */
    weightFactor: numeric("weight_factor", { precision: 6, scale: 4 })
      .default("1.0000")
      .notNull(),
    rankPosition: integer("rank_position"),
    ratingValue: integer("rating_value"),
    channel: voteChannelEnum("channel").default("WEB").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_poll_votes_poll").on(table.pollId),
    index("idx_poll_votes_option").on(table.optionId),
    index("idx_poll_votes_poll_option").on(table.pollId, table.optionId),
    index("idx_poll_votes_user").on(table.userId),
    index("idx_poll_votes_respondent").on(table.respondentId),
    index("idx_poll_votes_country").on(table.countryId),
    index("idx_poll_votes_region").on(table.regionId),
    uniqueIndex("idx_poll_votes_unique_user_opt").on(
      table.pollId,
      table.optionId,
      table.userId
    ),
    uniqueIndex("idx_poll_votes_unique_fp_opt").on(
      table.pollId,
      table.optionId,
      table.voterFingerprintHash
    ),
  ]
);
