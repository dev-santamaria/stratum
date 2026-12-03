/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: RESEARCH PAPER STUDIO & PORTAL TASKS (`research-workspace.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers the collaborative **Research Paper Dashboard** where employees,
 *   analysts, fellows, and volunteers co-author working papers, whitepapers,
 *   policy briefs, and empirical studies—complete with multi-author roles,
 *   immutable version snapshots, structured peer review, bibliographic
 *   citations, inline section commentary, and a Kanban task board.
 *
 * WHY WE NEED THIS MODULE SEPARATE FROM `editorial.ts`:
 *   - `editorial.ts` stores *public-facing* marketing blogs and packaged commercial
 *     dossiers (`research_reports`).
 *   - Writing a rigorous research paper requires an internal authoring lifecycle
 *     BEFORE publication: co-authoring across analysts + volunteers, saving
 *     milestone revisions (`research_paper_versions`), formal blinded/open peer
 *     review (`research_paper_reviews`), tracking dataset & academic citations
 *     (`research_paper_citations`), resolving inline reviewer comments
 *     (`research_paper_comments`), and assigning research deliverables on a
 *     shared task board (`workspace_tasks`). Once approved, a paper graduates
 *     straight into a published `research_report` via `linkedReportId`.
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE DOCUMENTS:
 *     * `research_papers`        (Naming Series: `STR-PAP-.YYYY.-.#####`) —
 *       locks an approved manuscript for publication; post-publication errata
 *       or retractions follow Cancel -> Amend (`amended_from_id`).
 *     * `research_paper_reviews` (Naming Series: `STR-REV-.YYYY.-.#####`) —
 *       formal peer-review verdicts locked upon reviewer sign-off.
 *   - COLLABORATION & TASK TABLES (Non-Submittable):
 *     * `research_paper_collaborators`, `research_paper_versions`,
 *       `research_paper_citations`, `research_paper_comments`,
 *       `workspace_tasks` (carries Naming Series `STR-TSK-.YYYY.-.#####`).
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
import { countries, tradeCorridors } from "./geo";
import { researchProjects, surveys } from "./research";
import { researchReports } from "./editorial";
import { departments } from "./workforce";
import {
  citationSourceTypeEnum,
  paperCollaboratorRoleEnum,
  paperTypeEnum,
  paperWorkflowStageEnum,
  priorityLevelEnum,
  reviewRecommendationEnum,
  taskStatusEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

/**
 * Research Papers (`research_papers`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Collaborative internal manuscript workspace backing the Portal Paper Studio.
 * WHY:  Supports rich Markdown + structured section/chart/LaTeX blocks, tracks
 *       peer-review workflow stages (`IDEATION -> DRAFTING -> PEER_REVIEW -> PUBLISHED`),
 *       and bridges directly into `research_reports` when released commercially.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `RESEARCH_PAPER` -> `STR-PAP-.YYYY.-.#####` (stored in `docCode`).
 */
export const researchPapers = pgTable(
  "research_papers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-PAP-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    subtitle: text("subtitle"),
    abstract: text("abstract"),
    paperType: paperTypeEnum("paper_type").default("WORKING_PAPER").notNull(),
    workflowStage: paperWorkflowStageEnum("workflow_stage")
      .default("DRAFTING")
      .notNull(),
    /** Optional link to the empirical field/survey Research Project generating this paper. */
    projectId: uuid("project_id").references(() => researchProjects.id, {
      onDelete: "set null",
    }),
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    leadAuthorUserId: text("lead_author_user_id")
      .references(() => users.id, { onDelete: "restrict" })
      .notNull(),
    /** Primary full-text manuscript body (indexed via GIN FTS in hardening SQL). */
    bodyMarkdown: text("body_markdown").default("").notNull(),
    /** Optional block-editor / section tree supporting charts, tables & LaTeX formulas. */
    structuredSections: jsonb("structured_sections")
      .$type<
        Array<{
          id: string;
          heading: string;
          order: number;
          content: string;
          chartConfig?: Record<string, unknown>;
        }>
      >()
      .default([])
      .notNull(),
    keywords: jsonb("keywords").$type<string[]>().default([]).notNull(),
    /** Current version counter incremented each time a snapshot is saved. */
    currentVersionNumber: integer("current_version_number").default(1).notNull(),
    /** Optional Digital Object Identifier once formally published. */
    doiIdentifier: varchar("doi_identifier", { length: 128 }).unique(),
    targetPublicationDesk: text("target_publication_desk"),
    /** Links to `research_reports` once the paper graduates into a published/paid dossier. */
    linkedReportId: uuid("linked_report_id").references(() => researchReports.id, {
      onDelete: "set null",
    }),
    isPublic: boolean("is_public").default(false).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => researchPapers.id,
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
    index("idx_papers_project").on(table.projectId),
    index("idx_papers_department").on(table.departmentId),
    index("idx_papers_corridor").on(table.corridorId),
    index("idx_papers_country").on(table.countryId),
    index("idx_papers_lead_author").on(table.leadAuthorUserId),
    index("idx_papers_linked_report").on(table.linkedReportId),
    index("idx_papers_stage").on(table.workflowStage),
    ...submittableLifecycleIndexes("papers", table),
  ]
);

/**
 * Research Paper Collaborators (`research_paper_collaborators`)
 *
 * WHAT: Co-authors, volunteer research assistants, data analysts, peer reviewers,
 *       and copy editors assigned to a specific manuscript.
 * WHY:  Controls per-paper editing/approval capabilities and preserves academic
 *       authorship order (`authorOrder`) and CRediT contribution statements.
 */
export const researchPaperCollaborators = pgTable(
  "research_paper_collaborators",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    paperId: uuid("paper_id")
      .references(() => researchPapers.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    role: paperCollaboratorRoleEnum("role").default("CO_AUTHOR").notNull(),
    authorOrder: integer("author_order").default(1).notNull(),
    contributionSummary: text("contribution_summary"),
    canEdit: boolean("can_edit").default(true).notNull(),
    canApprove: boolean("can_approve").default(false).notNull(),
    invitedById: text("invited_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    joinedAt: timestamp("joined_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_paper_collab_unique").on(table.paperId, table.userId),
    index("idx_paper_collab_user").on(table.userId),
    index("idx_paper_collab_invited_by").on(table.invitedById),
  ]
);

/**
 * Research Paper Versions (`research_paper_versions`)
 *
 * WHAT: Immutable point-in-time manuscript snapshots (`v1`, `v2`, `v3`...).
 * WHY:  Allows co-authors and directors to compare revisions side-by-side,
 *       anchor peer reviews to a frozen draft, and safely restore prior text.
 */
export const researchPaperVersions = pgTable(
  "research_paper_versions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    paperId: uuid("paper_id")
      .references(() => researchPapers.id, { onDelete: "cascade" })
      .notNull(),
    versionNumber: integer("version_number").notNull(),
    changeSummary: text("change_summary"),
    titleSnapshot: text("title_snapshot").notNull(),
    abstractSnapshot: text("abstract_snapshot"),
    bodyMarkdownSnapshot: text("body_markdown_snapshot").notNull(),
    structuredSectionsSnapshot: jsonb("structured_sections_snapshot")
      .$type<Array<Record<string, unknown>>>()
      .default([])
      .notNull(),
    createdById: text("created_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_paper_versions_unique").on(
      table.paperId,
      table.versionNumber
    ),
    index("idx_paper_versions_created_by").on(table.createdById),
  ]
);

/**
 * Research Paper Reviews (`research_paper_reviews`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Structured internal or external peer-review scorecards on a paper version.
 * WHY:  Guarantees institutional quality assurance before publishing—rubric
 *       scores (`1..5`) and formal recommendations are locked upon submission.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `PEER_REVIEW` -> `STR-REV-.YYYY.-.#####` (stored in `docCode`).
 */
export const researchPaperReviews = pgTable(
  "research_paper_reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-REV-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    paperId: uuid("paper_id")
      .references(() => researchPapers.id, { onDelete: "cascade" })
      .notNull(),
    versionId: uuid("version_id").references(() => researchPaperVersions.id, {
      onDelete: "set null",
    }),
    reviewerUserId: text("reviewer_user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    recommendation: reviewRecommendationEnum("recommendation").notNull(),
    /** Rubric scores (1..5 enforced via DB CHECK constraints). */
    methodologyScore: integer("methodology_score"),
    clarityScore: integer("clarity_score"),
    empiricalRigorScore: integer("empirical_rigor_score"),
    commentsToAuthors: text("comments_to_authors").notNull(),
    /** Visible only to Research/Editorial Directors, hidden from authors in blind reviews. */
    confidentialNotesToDirector: text("confidential_notes_to_director"),
    isBlindReview: boolean("is_blind_review").default(false).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => researchPaperReviews.id,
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
    index("idx_paper_reviews_paper").on(table.paperId),
    index("idx_paper_reviews_version").on(table.versionId),
    index("idx_paper_reviews_reviewer").on(table.reviewerUserId),
    ...submittableLifecycleIndexes("paper_reviews", table),
  ]
);

/**
 * Research Paper Citations (`research_paper_citations`)
 *
 * WHAT: Structured bibliography and primary-data provenance links per paper.
 * WHY:  Lets researchers cite both external academic literature (DOI/URL) and
 *       internal Stratum primary datasets (`linkedSurveyId` / `linkedReportId`),
 *       auto-generating formatted reference lists in APA/Chicago/BibTeX.
 */
export const researchPaperCitations = pgTable(
  "research_paper_citations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    paperId: uuid("paper_id")
      .references(() => researchPapers.id, { onDelete: "cascade" })
      .notNull(),
    /** Short inline citation key (e.g. 'ochieng2026kiosk'). */
    citationKey: varchar("citation_key", { length: 64 }).notNull(),
    sourceType: citationSourceTypeEnum("source_type")
      .default("ACADEMIC_PAPER")
      .notNull(),
    title: text("title").notNull(),
    authors: text("authors"),
    publicationYear: integer("publication_year"),
    publisherOrJournal: text("publisher_or_journal"),
    url: text("url"),
    doi: text("doi"),
    linkedSurveyId: uuid("linked_survey_id").references(() => surveys.id, {
      onDelete: "set null",
    }),
    linkedReportId: uuid("linked_report_id").references(() => researchReports.id, {
      onDelete: "set null",
    }),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_paper_citations_paper").on(table.paperId),
    uniqueIndex("idx_paper_citations_unique_key").on(
      table.paperId,
      table.citationKey
    ),
    index("idx_paper_citations_survey").on(table.linkedSurveyId),
    index("idx_paper_citations_report").on(table.linkedReportId),
  ]
);

/**
 * Research Paper Comments (`research_paper_comments`)
 *
 * WHAT: Google-Docs-style inline review threads anchored to a paper section.
 * WHY:  Enables asynchronous back-and-forth between lead authors, volunteers,
 *       and peer reviewers with explicit resolution tracking (`isResolved`).
 */
export const researchPaperComments = pgTable(
  "research_paper_comments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    paperId: uuid("paper_id")
      .references(() => researchPapers.id, { onDelete: "cascade" })
      .notNull(),
    parentId: uuid("parent_id").references(
      (): AnyPgColumn => researchPaperComments.id,
      { onDelete: "cascade" }
    ),
    /** Optional section ID or quoted text anchor within the manuscript. */
    sectionRef: text("section_ref"),
    authorUserId: text("author_user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    body: text("body").notNull(),
    isResolved: boolean("is_resolved").default(false).notNull(),
    resolvedById: text("resolved_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    resolvedAt: timestamp("resolved_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_paper_comments_paper").on(table.paperId),
    index("idx_paper_comments_parent").on(table.parentId),
    index("idx_paper_comments_author").on(table.authorUserId),
    index("idx_paper_comments_resolved_by").on(table.resolvedById),
  ]
);

/**
 * Workspace Tasks (`workspace_tasks`)
 *
 * WHAT: Internal Kanban & milestone deliverables board for employees, volunteers,
 *       and fellows across Research Projects and Research Papers.
 * WHY:  Gives logged-in portal users an actionable "My Tasks" dashboard widget
 *       linking directly to the exact study, paper, or department deliverable.
 * NAMING SERIES: `TASK` -> `STR-TSK-.YYYY.-.#####` (stored in `taskCode`).
 */
export const workspaceTasks = pgTable(
  "workspace_tasks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-TSK-2026-00001'). */
    taskCode: varchar("task_code", { length: 64 }).unique(),
    title: text("title").notNull(),
    description: text("description"),
    priority: priorityLevelEnum("priority").default("MEDIUM").notNull(),
    status: taskStatusEnum("status").default("TODO").notNull(),
    departmentId: uuid("department_id").references(() => departments.id, {
      onDelete: "set null",
    }),
    projectId: uuid("project_id").references(() => researchProjects.id, {
      onDelete: "set null",
    }),
    paperId: uuid("paper_id").references(() => researchPapers.id, {
      onDelete: "set null",
    }),
    assigneeUserId: text("assignee_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    reporterUserId: text("reporter_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    estimatedHours: numeric("estimated_hours", { precision: 6, scale: 2 }),
    actualHours: numeric("actual_hours", { precision: 6, scale: 2 }),
    tags: jsonb("tags").$type<string[]>().default([]).notNull(),
    dueAt: timestamp("due_at", { withTimezone: true }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_tasks_department").on(table.departmentId),
    index("idx_tasks_project").on(table.projectId),
    index("idx_tasks_paper").on(table.paperId),
    index("idx_tasks_assignee_status").on(table.assigneeUserId, table.status),
    index("idx_tasks_reporter").on(table.reporterUserId),
    index("idx_tasks_due").on(table.dueAt),
  ]
);
