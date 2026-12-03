/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: THE INTELLIGENCE GRAPH (`intelligence-graph.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers Pillar 1 (**The Intelligence Graph**): a continuously compounding
 *   semantic knowledge graph of emerging-market consumer segments, behaviors,
 *   brands, formulations, distributors, and regulations—backed by native
 *   `pgvector` embeddings, live telemetry signals, and interactive insights.
 *
 * WHY WE NEED THIS MODULE:
 *   - Traditional research firms deliver static PDF slide decks that go stale
 *     the day they are emailed. Stratum compounds every survey answer, retail
 *     kiosk sweep, and marketplace purchase into queryable `graph_nodes` and
 *     probabilistic `graph_edges` with full evidence provenance.
 *   - Native `vector(1536)` embeddings + HNSW cosine index (created in
 *     `0001_supabase_hardening.sql`) enable instant RAG/semantic retrieval
 *     without requiring a separate vector database.
 *
 * LIFECYCLE CLASSIFICATION:
 *   Continuous Knowledge Graph & Telemetry (NOT Frappe Submittable). Nodes,
 *   edges, and market signals evolve incrementally as new empirical evidence
 *   arrives. (Formal published dossiers live in `editorial.ts` as Submittables.)
 * ============================================================================
 */

import {
  pgTable,
  text,
  boolean,
  timestamp,
  numeric,
  jsonb,
  uuid,
  vector,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { organizations } from "./core";
import { countries, tradeCorridors } from "./geo";
import {
  graphEntityTypeEnum,
  graphRelationshipTypeEnum,
  insightCategoryEnum,
  marketSignalTypeEnum,
} from "./enums";

/**
 * Graph Nodes (`graph_nodes`)
 *
 * WHAT: Canonical market entities (consumer segments, motivations, brands,
 *       packaging formats, regulatory rules, opportunities) with vector embeddings.
 * WHY:  Acts as the semantic backbone connecting primary fieldwork, retail
 *       telemetry, and commercial Deal Room opportunities.
 */
export const graphNodes = pgTable(
  "graph_nodes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    entityType: graphEntityTypeEnum("entity_type").notNull(),
    label: text("label").notNull(),
    /** Nullable for pan-African or global concept nodes. */
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    properties: jsonb("properties").$type<Record<string, unknown>>().default({}).notNull(),
    /** Optional external vector index reference if mirrored outside Postgres. */
    vectorEmbeddingId: text("vector_embedding_id"),
    /** Native pgvector 1536-dim embedding indexed via HNSW (`vector_cosine_ops`). */
    embedding: vector("embedding", { dimensions: 1536 }),
    firstObservedAt: timestamp("first_observed_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    lastObservedAt: timestamp("last_observed_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_graph_nodes_type").on(table.entityType),
    index("idx_graph_nodes_country").on(table.countryId),
    index("idx_graph_nodes_label").on(table.label),
  ]
);

/**
 * Graph Edges (`graph_edges`)
 *
 * WHAT: Directed, weighted relationships linking two `graph_nodes` with
 *       calibrated confidence and traceable provenance (`evidenceSources`).
 * WHY:  Captures causal and behavioral market dynamics (e.g. "Urban Gen-Z"
 *       -[PREFERS]-> "KES 20 Single-Coin Sachet") backed by survey/field IDs.
 */
export const graphEdges = pgTable(
  "graph_edges",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceNodeId: uuid("source_node_id")
      .references(() => graphNodes.id, { onDelete: "cascade" })
      .notNull(),
    targetNodeId: uuid("target_node_id")
      .references(() => graphNodes.id, { onDelete: "cascade" })
      .notNull(),
    relationshipType: graphRelationshipTypeEnum("relationship_type").notNull(),
    weight: numeric("weight", { precision: 8, scale: 4 })
      .default("1.0000")
      .notNull(),
    confidenceScore: numeric("confidence_score", { precision: 5, scale: 4 })
      .default("1.0000")
      .notNull(),
    /** Provenance pointers back to `survey_responses`, `field_submissions`, or `orders`. */
    evidenceSources: jsonb("evidence_sources")
      .$type<Array<{ type: string; id: string; timestamp: string }>>()
      .default([])
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_graph_edges_source").on(table.sourceNodeId),
    index("idx_graph_edges_target").on(table.targetNodeId),
    index("idx_graph_edges_type").on(table.relationshipType),
    uniqueIndex("idx_graph_edges_unique_rel").on(
      table.sourceNodeId,
      table.targetNodeId,
      table.relationshipType
    ),
  ]
);

/**
 * Market Signals (`market_signals`)
 *
 * WHAT: Real-time telemetry alerts (pricing shifts, stockout surges, FX shocks,
 *       regulatory changes, consumer sentiment inflections).
 * WHY:  Powers live executive intelligence feeds (`/api/intelligence/signals`)
 *       and enterprise webhook triggers.
 */
export const marketSignals = pgTable(
  "market_signals",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    sector: text("sector").notNull(),
    signalType: marketSignalTypeEnum("signal_type").notNull(),
    headline: text("headline").notNull(),
    summary: text("summary").notNull(),
    sentimentScore: numeric("sentiment_score", { precision: 4, scale: 2 }),
    confidenceScore: numeric("confidence_score", { precision: 4, scale: 2 })
      .default("0.90")
      .notNull(),
    detectedAt: timestamp("detected_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
  },
  (table) => [
    index("idx_signals_country_sector").on(table.countryId, table.sector),
    index("idx_signals_corridor").on(table.corridorId),
    index("idx_signals_type").on(table.signalType),
    index("idx_signals_detected").on(table.detectedAt),
  ]
);

/**
 * Market Insights (`market_insights`)
 *
 * WHAT: Structured, decision-grade executive syntheses tied to `graph_nodes`.
 * WHY:  Bridges research findings directly into commercial execution—`deal_opportunities`
 *       references `market_insights.id` so every B2B deal traces back to empirical evidence.
 */
export const marketInsights = pgTable(
  "market_insights",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Null for public/syndicated Stratum insights; set for client-exclusive syntheses. */
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    title: text("title").notNull(),
    slug: text("slug").unique().notNull(),
    category: insightCategoryEnum("category").notNull(),
    keyFindings: jsonb("key_findings").$type<string[]>().default([]).notNull(),
    recommendedActions: jsonb("recommended_actions")
      .$type<string[]>()
      .default([])
      .notNull(),
    associatedNodeIds: jsonb("associated_node_ids")
      .$type<string[]>()
      .default([])
      .notNull(),
    isPublic: boolean("is_public").default(false).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_insights_org").on(table.organizationId),
    index("idx_insights_country").on(table.countryId),
    index("idx_insights_corridor").on(table.corridorId),
    index("idx_insights_category").on(table.category),
    index("idx_insights_public_published").on(table.isPublic, table.publishedAt),
  ]
);
