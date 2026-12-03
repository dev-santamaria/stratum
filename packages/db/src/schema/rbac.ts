/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: GRANULAR DB-DRIVEN RBAC (`rbac.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Implements a normalized, database-backed Role-Based Access Control (RBAC)
 *   engine with optional ABAC conditions and explicit user-level overrides.
 *
 * WHY WE NEED THIS MODULE:
 *   A research institution + multi-vendor marketplace + editorial desk + B2B
 *   deal room cannot rely on simple `admin / user` flags:
 *     - A Field Enumerator must submit field interviews without seeing other
 *       clients' financial Deal Rooms.
 *     - A Vendor Owner manages their own storefront SKUs/orders without editing
 *       Stratum editorial blog posts or approving other vendors.
 *     - A Client's Legal Counsel may need read-only access to ONE specific
 *       Deal Room (`resourceType = 'deal_room'`, `resourceId = <uuid>`) while
 *       holding no broader org admin permissions.
 *   Storing roles and permissions in Postgres lets administrators create custom
 *   roles, grant time-bound access (`expiresAt`), and audit every change
 *   without redeploying code.
 *
 * EVALUATION PRECEDENCE (implemented in `packages/db/src/rbac/resolver.ts`):
 *   1. Banned or non-ACTIVE users receive ZERO permissions.
 *   2. `users.systemRole === 'SUPER_ADMIN'` starts with all permissions.
 *   3. Union of permissions from active `user_role_assignments` matching the
 *      requested scope (Platform + Organization + specific Resource).
 *   4. Apply `permission_overrides`: ALLOW adds capability, DENY removes it
 *      (DENY always wins).
 * ============================================================================
 */

import {
  pgTable,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  primaryKey,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { overrideEffectEnum, rbacScopeEnum } from "./enums";

/**
 * Roles (`roles`)
 *
 * WHAT: Named bundles of permissions scoped to Platform, Organization, Project,
 *       Deal Room, or Vendor Store boundaries.
 * WHY:  Separates built-in system roles (`isSystem = true`, seeded from
 *       `packages/db/src/rbac/catalog.ts`) from future custom enterprise roles.
 */
export const roles = pgTable(
  "roles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Stable machine slug (e.g. 'research_director', 'vendor_owner', 'deal_room_broker'). */
    slug: text("slug").unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    /** Access boundary at which this role applies. */
    scope: rbacScopeEnum("scope").default("ORGANIZATION").notNull(),
    /** System roles cannot be deleted via admin UI. */
    isSystem: boolean("is_system").default(false).notNull(),
    /** Precedence rank (lower number = higher institutional authority). */
    priority: integer("priority").default(100).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_roles_scope").on(table.scope),
    index("idx_roles_priority").on(table.priority),
  ]
);

/**
 * Permissions (`permissions`)
 *
 * WHAT: Atomic capability registry following `domain:resource:action` syntax
 *       (e.g. `editorial:blog:publish`, `billing:escrow:manage`, `research:survey:publish`).
 * WHY:  Decouples Hono route guards from hardcoded role names—endpoints check
 *       capabilities (`hasPermission('market:vendor:approve')`), not role titles.
 */
export const permissions = pgTable(
  "permissions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Canonical permission key matching `PERMISSION_KEYS` in `rbac/catalog.ts`. */
    key: text("key").unique().notNull(),
    domain: text("domain").notNull(),
    resource: text("resource").notNull(),
    action: text("action").notNull(),
    description: text("description"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_permissions_domain").on(table.domain),
    uniqueIndex("idx_permissions_domain_res_action").on(
      table.domain,
      table.resource,
      table.action
    ),
  ]
);

/**
 * Role Permissions (`role_permissions`)
 *
 * WHAT: Many-to-many join attaching atomic permissions to roles.
 * WHY:  Supports optional ABAC `conditions` (e.g. `{ ownOnly: true }` or
 *       `{ maxDealValueUsd: 50000 }`) evaluated by route handlers when needed.
 */
export const rolePermissions = pgTable(
  "role_permissions",
  {
    roleId: uuid("role_id")
      .references(() => roles.id, { onDelete: "cascade" })
      .notNull(),
    permissionId: uuid("permission_id")
      .references(() => permissions.id, { onDelete: "cascade" })
      .notNull(),
    /** Optional Attribute-Based Access Control constraints for this grant. */
    conditions: jsonb("conditions")
      .$type<{
        ownOnly?: boolean;
        allowedCountries?: string[];
        maxDealValueUsd?: number;
        [key: string]: unknown;
      }>()
      .default({})
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.roleId, table.permissionId] }),
    index("idx_role_permissions_permission").on(table.permissionId),
  ]
);

/**
 * User Role Assignments (`user_role_assignments`)
 *
 * WHAT: Assigns a role to a user at one of three granularities:
 *         1. Platform-wide: `organizationId IS NULL AND resourceId IS NULL`
 *         2. Tenant-wide:   `organizationId = <orgId> AND resourceId IS NULL`
 *         3. Resource-level: `resourceType = 'deal_room' AND resourceId = <id>`
 * WHY:  Enables zero-friction multi-tenancy and temporary external collaborators
 *       (e.g. external legal auditors with an automatic `expiresAt` cutoff).
 */
export const userRoleAssignments = pgTable(
  "user_role_assignments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    roleId: uuid("role_id")
      .references(() => roles.id, { onDelete: "cascade" })
      .notNull(),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    /** Optional fine-grained resource type (e.g. 'research_project', 'deal_room', 'vendor_store'). */
    resourceType: text("resource_type"),
    /** Optional specific entity UUID/ID when scoped to a single resource. */
    resourceId: text("resource_id"),
    assignedById: text("assigned_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    /** Optional automatic revocation timestamp for time-bound access. */
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_user_roles_user").on(table.userId),
    index("idx_user_roles_role").on(table.roleId),
    index("idx_user_roles_org").on(table.organizationId),
    index("idx_user_roles_user_org").on(table.userId, table.organizationId),
    index("idx_user_roles_resource").on(table.resourceType, table.resourceId),
    index("idx_user_roles_assigned_by").on(table.assignedById),
    uniqueIndex("idx_user_roles_unique_assignment").on(
      table.userId,
      table.roleId,
      table.organizationId,
      table.resourceType,
      table.resourceId
    ),
  ]
);

/**
 * Permission Overrides (`permission_overrides`)
 *
 * WHAT: Explicit per-user ALLOW or DENY exceptions with audit justification.
 * WHY:  Handles real-world institutional exceptions without exploding the number
 *       of roles (e.g. temporarily denying `research:response:export` for a
 *       contractor under audit review). DENY always overrides ALLOW.
 */
export const permissionOverrides = pgTable(
  "permission_overrides",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    permissionId: uuid("permission_id")
      .references(() => permissions.id, { onDelete: "cascade" })
      .notNull(),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    resourceType: text("resource_type"),
    resourceId: text("resource_id"),
    effect: overrideEffectEnum("effect").notNull(),
    reason: text("reason"),
    grantedById: text("granted_by_id").references(() => users.id, {
      onDelete: "set null",
    }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_perm_overrides_user").on(table.userId),
    index("idx_perm_overrides_permission").on(table.permissionId),
    index("idx_perm_overrides_org").on(table.organizationId),
    index("idx_perm_overrides_granted_by").on(table.grantedById),
  ]
);
