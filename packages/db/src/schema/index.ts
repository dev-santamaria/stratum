/**
 * ============================================================================
 * STRATUM DATABASE SCHEMA — BARREL ENTRY (`packages/db/src/schema/index.ts`)
 * ============================================================================
 *
 * MODULE DEPENDENCY DAG (acyclic by design):
 *   1. enums.ts              — All PostgreSQL pgEnum types (leaf module)
 *   2. geo.ts                — Currencies, countries, regions, trade corridors, compliance
 *   3. core.ts               — Better Auth identity, sessions, multi-tenant orgs, API keys, audit logs
 *   4. document-helpers.ts   — Reusable Frappe-style Submittable columns & FK indexes
 *   5. documents.ts          — Naming Series registry & Document Status transition ledger
 *   6. rbac.ts               — Normalized roles, permissions, scoped assignments & overrides
 *   7. research.ts           — Panels, respondents, rewards, projects, surveys, quotas, qualitative & synthetic
 *   8. polls.ts              — Dedicated Stratum Polls engine (series, public/embed polls, weighted votes)
 *   9. intelligence-graph.ts — Knowledge graph (pgvector), real-time market signals & insights
 *  10. intermediation.ts     — Deal opportunities, vetted distributors, matches, NDA Deal Rooms
 *  11. field-force.ts        — Enumerators, geofenced campaigns, assignments, GPS/audio submissions & QA audits
 *  12. editorial.ts          — Blogs, comments, Research Reports (Dossiers), Research Briefs, newsletters
 *  13. market.ts             — Pillar 4 Testbed + Full Hybrid Multi-Vendor Shop, Auctions & Digital Entitlements
 *  14. billing.ts            — Subscription plans, tenant subscriptions, M-Pesa/Stripe payments, escrow & invoices
 *  15. operations.ts         — Consultation CRM (<6h SLA), Careers/Fellowships, notifications & webhooks
 *  16. workforce.ts          — Departments, Employee/Volunteer/Fellow portal profiles, hours logs & announcements
 *  17. research-workspace.ts — Collaborative Research Paper Studio, versions, peer review, citations & Kanban tasks
 *  18. messaging.ts          — In-app messaging (DMs, channels, paper/project rooms, reactions) & notification prefs
 *  19. ethics.ts             — Research Ethics / IRB clearances, localized consent forms & consent/withdrawal ledger
 *  20. relations.ts          — Complete bidirectional Drizzle relational graph
 * ============================================================================
 */

export * from "./enums";
export * from "./geo";
export * from "./core";
export * from "./document-helpers";
export * from "./documents";
export * from "./rbac";
export * from "./research";
export * from "./polls";
export * from "./intelligence-graph";
export * from "./intermediation";
export * from "./field-force";
export * from "./editorial";
export * from "./market";
export * from "./billing";
export * from "./operations";
export * from "./workforce";
export * from "./research-workspace";
export * from "./messaging";
export * from "./ethics";
export * from "./relations";
