/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: EDITORIAL, BLOGS & RESEARCH PUBLICATIONS (`editorial.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers Stratum's complete publishing & thought-leadership stack:
 *     - `/blogs`           -> Long-form analytical essays & field dispatches
 *     - `/reports`         -> Syndicated & paid empirical Research Dossiers
 *     - `/research-briefs` -> Methodological scoping charters & blueprints
 *     - Newsletter         -> Bi-weekly executive market dispatch list
 *
 * WHY WE NEED THIS MODULE:
 *   - Replaces static hardcoded React arrays in `apps/web` with full CMS,
 *     editorial approval workflows, full-text search (GIN tsvector + trigram),
 *     moderated reader commentary, and direct monetization bridging paid
 *     `research_reports` into `catalog_products` + `digital_entitlements`.
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `blog_posts`       (Naming Series: `STR-BLG-.YYYY.-.#####`) — drafts
 *       authored by analysts, formally submitted/published by Editorial Director,
 *       with retracted/corrected editions tracked via Cancelled -> Amended.
 *     * `research_reports` (Naming Series: `STR-RPT-.YYYY.-.#####` in `code`) —
 *       institutional dossiers with locked findings & pricing once submitted.
 *     * `research_briefs`  (Naming Series: `STR-BRF-.YYYY.-.#####` in `code`) —
 *       published scoping blueprints with formal version lineage.
 *   - SUPPORTING TABLES (Non-Submittable):
 *     * `editorial_authors`, `content_categories`, `tags`, `blog_post_tags`,
 *       `blog_comments`, `blog_reactions`, `newsletter_subscribers`.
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
  primaryKey,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { users } from "./core";
import { countries, currencies, tradeCorridors } from "./geo";
import { researchProjects } from "./research";
import {
  commentStatusEnum,
  contentScopeEnum,
  contentStatusEnum,
  newsletterStatusEnum,
  reactionTypeEnum,
  reportAccessTierEnum,
  reportClassificationEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Editorial Authors & Research Desks (`editorial_authors`)
 *
 * WHAT: Public byline profiles for named analysts or institutional desks
 *       (e.g. "Dr. Evans Ochieng & Stratum Retail Intelligence Desk").
 * WHY:  Decouples public authorship attribution from `users` so institutional
 *       desks can publish without tying a report to a single login account.
 */
export const editorialAuthors = pgTable(
  "editorial_authors",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    slug: text("slug").unique().notNull(),
    displayName: text("display_name").notNull(),
    roleTitle: text("role_title").notNull(),
    deskLocation: text("desk_location").default("Nairobi HQ"),
    bio: text("bio"),
    avatarUrl: text("avatar_url"),
    socialLinks: jsonb("social_links")
      .$type<{ linkedin?: string; twitter?: string; orcid?: string }>()
      .default({})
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
    index("idx_editorial_authors_user").on(table.userId),
    index("idx_editorial_authors_active").on(table.isActive),
  ]
);

/**
 * Content Categories (`content_categories`)
 *
 * WHAT: Hierarchical editorial practice taxonomy (`RETAIL`, `TRADE`, `HEALTHCARE`,
 *       `SUSTAINABILITY`, `SENSORY`, `ENTERPRISE`).
 * WHY:  Powers consistent filter pills across `/blogs`, `/reports`, and `/insights`.
 */
export const contentCategories = pgTable(
  "content_categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    parentId: uuid("parent_id").references((): AnyPgColumn => contentCategories.id, {
      onDelete: "set null",
    }),
    slug: text("slug").unique().notNull(),
    name: text("name").notNull(),
    filterCode: varchar("filter_code", { length: 40 }).notNull(),
    description: text("description"),
    scope: contentScopeEnum("scope").default("ALL").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_content_categories_parent").on(table.parentId),
    index("idx_content_categories_filter").on(table.filterCode),
    index("idx_content_categories_scope").on(table.scope),
  ]
);

/**
 * Tags (`tags`)
 *
 * WHAT: Flat keyword vocabulary for cross-cutting editorial topics.
 * WHY:  Enables topic clustering and related-reading recommendations.
 */
export const tags = pgTable("tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").unique().notNull(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * Blog Posts (`blog_posts`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Long-form analytical essays, field dispatches, and econometric perspectives.
 * WHY:  Full-text indexed (GIN tsvector + trigram) and governed by Frappe-style
 *       Draft -> Submitted -> Cancelled -> Amended workflow so retracted or
 *       revised institutional dispatches keep full editorial provenance.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `BLOG_POST` -> `STR-BLG-.YYYY.-.#####` (stored in `docCode`).
 */
export const blogPosts = pgTable(
  "blog_posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-BLG-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    summary: text("summary").notNull(),
    /** Highlighted executive finding box rendered above the article body. */
    keyTakeaway: text("key_takeaway"),
    bodyMarkdown: text("body_markdown").notNull(),
    bodyParagraphs: jsonb("body_paragraphs").$type<string[]>().default([]).notNull(),
    coverImageUrl: text("cover_image_url"),
    authorId: uuid("author_id")
      .references(() => editorialAuthors.id, { onDelete: "restrict" })
      .notNull(),
    categoryId: uuid("category_id")
      .references(() => contentCategories.id, { onDelete: "restrict" })
      .notNull(),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    readTimeMinutes: integer("read_time_minutes").default(5).notNull(),
    /** Publication visibility state (DRAFT, IN_REVIEW, SCHEDULED, PUBLISHED, ARCHIVED). */
    status: contentStatusEnum("status").default("DRAFT").notNull(),
    isFeatured: boolean("is_featured").default(false).notNull(),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    viewCount: integer("view_count").default(0).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => blogPosts.id,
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
    index("idx_blog_posts_author").on(table.authorId),
    index("idx_blog_posts_category").on(table.categoryId),
    index("idx_blog_posts_corridor").on(table.corridorId),
    index("idx_blog_posts_country").on(table.countryId),
    index("idx_blog_posts_status_pub").on(table.status, table.publishedAt),
    index("idx_blog_posts_featured").on(table.isFeatured),
    ...submittableLifecycleIndexes("blog_posts", table),
  ]
);

/**
 * Blog Post Tags (`blog_post_tags`)
 *
 * WHAT: Many-to-many join attaching topic tags to blog posts.
 * WHY:  Normalized tagging enables fast tag filtering and tag-cloud counts.
 */
export const blogPostTags = pgTable(
  "blog_post_tags",
  {
    postId: uuid("post_id")
      .references(() => blogPosts.id, { onDelete: "cascade" })
      .notNull(),
    tagId: uuid("tag_id")
      .references(() => tags.id, { onDelete: "cascade" })
      .notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.postId, table.tagId] }),
    index("idx_blog_post_tags_tag").on(table.tagId),
  ]
);

/**
 * Blog Comments (`blog_comments`)
 *
 * WHAT: Moderated, threaded reader commentary on published essays.
 * WHY:  Supports institutional reader discourse while preventing spam via
 *       explicit `status` moderation (`PENDING -> APPROVED / REJECTED / SPAM`).
 */
export const blogComments = pgTable(
  "blog_comments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    postId: uuid("post_id")
      .references(() => blogPosts.id, { onDelete: "cascade" })
      .notNull(),
    parentId: uuid("parent_id").references((): AnyPgColumn => blogComments.id, {
      onDelete: "cascade",
    }),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    guestName: text("guest_name"),
    guestEmail: text("guest_email"),
    body: text("body").notNull(),
    status: commentStatusEnum("status").default("PENDING").notNull(),
    moderatedById: text("moderated_by_id").references(() => users.id, {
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
    index("idx_blog_comments_post").on(table.postId),
    index("idx_blog_comments_parent").on(table.parentId),
    index("idx_blog_comments_user").on(table.userId),
    index("idx_blog_comments_moderator").on(table.moderatedById),
    index("idx_blog_comments_status").on(table.status),
  ]
);

/**
 * Blog Reactions (`blog_reactions`)
 *
 * WHAT: Per-user likes, bookmarks, and insightful endorsements.
 * WHY:  Enforces one reaction per `(post, user, reactionType)` via unique index.
 */
export const blogReactions = pgTable(
  "blog_reactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    postId: uuid("post_id")
      .references(() => blogPosts.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    reactionType: reactionTypeEnum("reaction_type").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_blog_reactions_unique").on(
      table.postId,
      table.userId,
      table.reactionType
    ),
    index("idx_blog_reactions_user").on(table.userId),
  ]
);

/**
 * Research Reports (`research_reports`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Formal empirical dossiers & syndicated studies sold or licensed on `/reports`.
 * WHY:  Bridges primary research (`sourceProjectId`) to commercial distribution
 *       (`catalog_products` + `digital_entitlements`). Treated as a Submittable
 *       Document so released empirical studies cannot be silently altered after
 *       institutional clients purchase them—errata create an Amended edition.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `RESEARCH_REPORT` -> `STR-RPT-.YYYY.-.#####` (or custom code like `REP-FMCG-26` in `code`).
 */
export const researchReports = pgTable(
  "research_reports",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Institutional dossier code / Naming Series output (e.g. 'REP-FMCG-26' or 'STR-RPT-2026-00001'). */
    code: varchar("code", { length: 64 }).unique().notNull(),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    sector: text("sector").notNull(),
    categoryId: uuid("category_id").references(() => contentCategories.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    classification: reportClassificationEnum("classification")
      .default("EXECUTIVE_STUDY")
      .notNull(),
    publishedPeriod: varchar("published_period", { length: 32 }).notNull(),
    sampleSizeLabel: text("sample_size_label").notNull(),
    methodology: text("methodology").notNull(),
    executiveSummary: text("executive_summary").notNull(),
    highlights: jsonb("highlights").$type<string[]>().default([]).notNull(),
    pageCount: integer("page_count").default(40).notNull(),
    coverImageUrl: text("cover_image_url"),
    /** Public excerpt PDF path for pre-purchase preview. */
    previewFilePath: text("preview_file_path"),
    /** Private Supabase Storage path unlocked only via `digital_entitlements`. */
    fullFilePath: text("full_file_path"),
    accessTier: reportAccessTierEnum("access_tier")
      .default("PAID_SINGLE")
      .notNull(),
    priceUsd: numeric("price_usd", { precision: 12, scale: 2 }),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    sourceProjectId: uuid("source_project_id").references(
      () => researchProjects.id,
      { onDelete: "set null" }
    ),
    authorId: uuid("author_id").references(() => editorialAuthors.id, {
      onDelete: "set null",
    }),
    status: contentStatusEnum("status").default("DRAFT").notNull(),
    downloadCount: integer("download_count").default(0).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => researchReports.id,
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
    index("idx_reports_category").on(table.categoryId),
    index("idx_reports_corridor").on(table.corridorId),
    index("idx_reports_country").on(table.countryId),
    index("idx_reports_currency").on(table.currencyCode),
    index("idx_reports_project").on(table.sourceProjectId),
    index("idx_reports_author").on(table.authorId),
    index("idx_reports_status_pub").on(table.status, table.publishedAt),
    index("idx_reports_access_tier").on(table.accessTier),
    ...submittableLifecycleIndexes("reports", table),
  ]
);

/**
 * Research Briefs (`research_briefs`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Methodological scoping charters & sample architectures displayed on `/research-briefs`.
 * WHY:  Demonstrates institutional rigor (95% CI, hypotheses, fieldwork protocols)
 *       and serves as reusable templates when prospective clients commission studies.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `RESEARCH_BRIEF` -> `STR-BRF-.YYYY.-.#####` (stored in `code`).
 */
export const researchBriefs = pgTable(
  "research_briefs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Institutional brief code / Naming Series output (e.g. 'STR-FMCG-2026-01' or 'STR-BRF-2026-00001'). */
    code: varchar("code", { length: 64 }).unique().notNull(),
    slug: text("slug").unique().notNull(),
    briefNumber: varchar("brief_number", { length: 10 }).notNull(),
    sectorTag: text("sector_tag").notNull(),
    serviceCategory: text("service_category").notNull(),
    serviceNumber: varchar("service_number", { length: 20 }),
    ctaParam: varchar("cta_param", { length: 64 }).default("COMMISSION_RESEARCH"),
    title: text("title").notNull(),
    tagline: text("tagline"),
    geography: text("geography").notNull(),
    geographyShort: text("geography_short"),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    targetRespondents: text("target_respondents").notNull(),
    samplePower: text("sample_power").notNull(),
    sampleCount: text("sample_count").notNull(),
    confidenceInterval: text("confidence_interval").notNull(),
    methodology: text("methodology").notNull(),
    problemFraming: jsonb("problem_framing")
      .$type<{ headline: string; narrative: string; marketDisconnect: string }>()
      .notNull(),
    coreHypotheses: jsonb("core_hypotheses")
      .$type<
        Array<{
          code: string;
          assumption: string;
          fieldFinding: string;
          impactTag: string;
        }>
      >()
      .default([])
      .notNull(),
    fieldworkProtocols: jsonb("fieldwork_protocols")
      .$type<string[]>()
      .default([])
      .notNull(),
    deliverables: jsonb("deliverables")
      .$type<
        Array<{ num: string; format: string; title: string; desc: string }>
      >()
      .default([])
      .notNull(),
    illustrativeArtifact: jsonb("illustrative_artifact")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    status: contentStatusEnum("status").default("PUBLISHED").notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => researchBriefs.id,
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
    index("idx_briefs_corridor").on(table.corridorId),
    index("idx_briefs_status").on(table.status),
    ...submittableLifecycleIndexes("briefs", table),
  ]
);

/**
 * Newsletter Subscribers (`newsletter_subscribers`)
 *
 * WHAT: Opt-in executive intelligence dispatch subscribers with corridor preferences.
 * WHY:  Backs the newsletter form on `/blogs` with double-opt-in confirmation
 *       (`verificationToken`) and unsubscribe compliance.
 */
export const newsletterSubscribers = pgTable(
  "newsletter_subscribers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    email: text("email").unique().notNull(),
    userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
    status: newsletterStatusEnum("status")
      .default("PENDING_CONFIRMATION")
      .notNull(),
    preferredCorridors: jsonb("preferred_corridors")
      .$type<string[]>()
      .default([])
      .notNull(),
    preferredSectors: jsonb("preferred_sectors")
      .$type<string[]>()
      .default([])
      .notNull(),
    sourcePage: text("source_page"),
    verificationToken: varchar("verification_token", { length: 128 }),
    subscribedAt: timestamp("subscribed_at", { withTimezone: true }),
    unsubscribedAt: timestamp("unsubscribed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_newsletter_user").on(table.userId),
    index("idx_newsletter_status").on(table.status),
  ]
);
