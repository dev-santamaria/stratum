/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: IDENTITY, BETTER AUTH & MULTI-TENANCY (`core.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Owns authentication, session management, multi-tenant organizations,
 *   enterprise API keys, and the immutable platform security audit trail.
 *
 * WHY WE NEED THIS MODULE:
 *   1. Better Auth Compatibility: `users`, `sessions`, `accounts`,
 *      `verifications`, `organizations`, `members`, and `invitations` follow
 *      the exact column contract expected by Better Auth (+ its Organization
 *      and Admin plugins), keeping auth self-hosted inside our Hono API on
 *      Vercel without vendor lock-in.
 *   2. Multi-Tenant Isolation: Every B2B client, research partner, distributor,
 *      or marketplace vendor operates inside an `organizations` tenant boundary.
 *   3. Enterprise API Access & Compliance: `api_keys` powers programmatic
 *      Intelligence Graph consumers, while `audit_logs` provides a tamper-evident
 *      security ledger for SOC2 / NDPR / KDPA compliance.
 *
 * SECURITY ARCHITECTURE NOTE:
 *   Because Better Auth mediates sessions through Hono (not Supabase Auth's
 *   `auth.users`), all `public.*` tables have Supabase RLS enabled with zero
 *   permissive `anon`/`authenticated` policies. Never expose `DATABASE_URL`
 *   or `SUPABASE_SERVICE_ROLE_KEY` to client bundles.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  integer,
  jsonb,
  uuid,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { countries } from "./geo";
import {
  invitationStatusEnum,
  orgStatusEnum,
  orgTierEnum,
  systemRoleEnum,
  userStatusEnum,
} from "./enums";

/**
 * Users (`users`)
 *
 * WHAT: Central identity record for every human actor on Stratum (staff,
 *       enterprise clients, vendors, field enumerators, panelists, shoppers).
 * WHY:  Unifies identity across Better Auth sessions and all domain modules.
 *       Uses `text` PK (cuid/nanoid) as required by Better Auth's adapter.
 */
export const users = pgTable(
  "users",
  {
    /** Better Auth text primary key (nanoid/cuid/uuid string). */
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").unique().notNull(),
    emailVerified: boolean("email_verified").default(false).notNull(),
    image: text("image"),
    phoneNumber: varchar("phone_number", { length: 30 }),
    countryId: uuid("country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    /** Fast-path platform staff designation; fine-grained capabilities live in `rbac.ts`. */
    systemRole: systemRoleEnum("system_role").default("USER").notNull(),
    status: userStatusEnum("status").default("ACTIVE").notNull(),
    // Better Auth Admin plugin fields
    banned: boolean("banned").default(false).notNull(),
    banReason: text("ban_reason"),
    banExpires: timestamp("ban_expires", { withTimezone: true }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    /** Soft-delete timestamp preserving historical audit/order attribution. */
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_users_email").on(table.email),
    index("idx_users_country").on(table.countryId),
    index("idx_users_status").on(table.status),
    index("idx_users_system_role").on(table.systemRole),
  ]
);

/**
 * Sessions (`sessions`)
 *
 * WHAT: Active Better Auth login sessions with active-tenant context.
 * WHY:  Supports immediate session revocation (unlike stateless JWTs), device
 *       tracking, organization switching (`activeOrganizationId`), and
 *       audited admin impersonation (`impersonatedBy`).
 */
export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    token: text("token").unique().notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    /** Currently selected tenant organization in the user's workspace switcher. */
    activeOrganizationId: text("active_organization_id"),
    /** Admin user ID when an authorized support/admin impersonation session is active. */
    impersonatedBy: text("impersonated_by"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_sessions_user").on(table.userId),
    index("idx_sessions_token").on(table.token),
    index("idx_sessions_active_org").on(table.activeOrganizationId),
    index("idx_sessions_expires").on(table.expiresAt),
  ]
);

/**
 * Accounts (`accounts`)
 *
 * WHAT: Credential password hashes and linked OAuth provider tokens (Google, Microsoft).
 * WHY:  Required by Better Auth to allow one user to authenticate via multiple
 *       methods (email+password AND corporate SSO) under a single identity.
 */
export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    accountId: text("account_id").notNull(),
    /** Provider identifier: 'credential', 'google', 'microsoft', etc. */
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    /** Scrypt/Argon2 password hash when `providerId = 'credential'`. */
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_accounts_user").on(table.userId),
    uniqueIndex("idx_accounts_provider_account").on(
      table.providerId,
      table.accountId
    ),
  ]
);

/**
 * Verifications (`verifications`)
 *
 * WHAT: Short-lived tokens for email verification, password resets, and OTPs.
 * WHY:  Required by Better Auth for secure out-of-band identity verification.
 */
export const verifications = pgTable(
  "verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_verifications_identifier").on(table.identifier),
    index("idx_verifications_expires").on(table.expiresAt),
  ]
);

/**
 * Organizations (`organizations`)
 *
 * WHAT: Multi-tenant workspace entities (FMCG brands, investors, NGOs,
 *       verified distributors, marketplace vendors, and Stratum itself).
 * WHY:  Isolates proprietary research projects, subscriptions, deal rooms,
 *       invoices, and vendor storefronts cleanly by tenant.
 */
export const organizations = pgTable(
  "organizations",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").unique().notNull(),
    logo: text("logo"),
    tier: orgTierEnum("tier").default("GROWTH").notNull(),
    industry: text("industry"), // e.g. 'FMCG', 'FINTECH', 'PHARMA', 'ENERGY'
    headquartersCountryId: uuid("headquarters_country_id").references(
      () => countries.id,
      { onDelete: "set null" }
    ),
    billingEmail: text("billing_email"),
    /** Statutory tax ID for formal invoicing (e.g. KRA PIN, VAT ID, EIN). */
    taxIdentifier: text("tax_identifier"),
    websiteUrl: text("website_url"),
    status: orgStatusEnum("status").default("ACTIVE").notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_organizations_slug").on(table.slug),
    index("idx_organizations_tier").on(table.tier),
    index("idx_organizations_hq_country").on(table.headquartersCountryId),
    index("idx_organizations_status").on(table.status),
  ]
);

/**
 * Members (`members`)
 *
 * WHAT: Join table associating users with organizations (Better Auth org plugin).
 * WHY:  Establishes basic tenant membership; granular capabilities inside the
 *       tenant are resolved via `user_role_assignments` in `rbac.ts`.
 */
export const members = pgTable(
  "members",
  {
    id: text("id").primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    role: text("role").default("member").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_members_org_user").on(table.organizationId, table.userId),
    index("idx_members_user").on(table.userId),
  ]
);

/**
 * Invitations (`invitations`)
 *
 * WHAT: Pending email invitations to join an organization with an initial role.
 * WHY:  Supports controlled enterprise onboarding with expiring invite tokens.
 */
export const invitations = pgTable(
  "invitations",
  {
    id: text("id").primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    email: text("email").notNull(),
    role: text("role").default("member").notNull(),
    status: invitationStatusEnum("status").default("pending").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    inviterId: text("inviter_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_invitations_org").on(table.organizationId),
    index("idx_invitations_email").on(table.email),
    index("idx_invitations_inviter").on(table.inviterId),
  ]
);

/**
 * API Keys (`api_keys`)
 *
 * WHAT: Scoped machine-to-machine credentials for Stratum's Developer Platform.
 * WHY:  Allows enterprise data engineering teams to pull Intelligence Graph
 *       signals and polling telemetry into BI pipelines without user sessions.
 *       Raw secrets are NEVER stored—only `keyPrefix` (for UI display) + `keyHash`.
 */
export const apiKeys = pgTable(
  "api_keys",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(),
    /** Non-secret prefix displayed in dashboards (e.g. 'str_live_9a2f'). */
    keyPrefix: varchar("key_prefix", { length: 12 }).notNull(),
    /** SHA-256 / Argon2 hash of the full secret key. */
    keyHash: text("key_hash").notNull(),
    /** Subset of canonical RBAC permission keys granted to this API key. */
    permissions: jsonb("permissions")
      .$type<string[]>()
      .default(["intelligence:signal:read"])
      .notNull(),
    rateLimitPerMin: integer("rate_limit_per_min").default(60).notNull(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_api_keys_org").on(table.organizationId),
    index("idx_api_keys_user").on(table.userId),
    uniqueIndex("idx_api_keys_hash").on(table.keyHash),
  ]
);

/**
 * Audit Logs (`audit_logs`)
 *
 * WHAT: Append-only security & compliance log of sensitive mutations and exports.
 * WHY:  Provides non-repudiation for data exports, NDA signings, role changes,
 *       and financial refunds. For formal document Draft->Submit->Cancel history,
 *       see `document_status_logs` in `documents.ts`.
 */
export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    actorId: text("actor_id").references(() => users.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(), // e.g. 'EXPORT_DATASET', 'ASSIGN_ROLE', 'SIGN_NDA'
    entityType: text("entity_type").notNull(),
    entityId: text("entity_id").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    changes: jsonb("changes").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_audit_logs_org").on(table.organizationId),
    index("idx_audit_logs_actor").on(table.actorId),
    index("idx_audit_logs_entity").on(table.entityType, table.entityId),
    index("idx_audit_logs_created").on(table.createdAt),
  ]
);
