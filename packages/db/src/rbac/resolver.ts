import { and, eq, gt, isNull, or } from "drizzle-orm";
import type { Database } from "../client";
import {
  permissionOverrides,
  permissions,
  rolePermissions,
  roles,
  userRoleAssignments,
} from "../schema/rbac";
import { users } from "../schema/core";
import type { PermissionKey } from "./catalog";
import { PERMISSION_KEYS } from "./catalog";

export interface RbacContext {
  userId: string;
  organizationId?: string | null;
  resourceType?: string | null;
  resourceId?: string | null;
}

export interface ResolvedPermissions {
  roles: string[];
  permissions: Set<PermissionKey>;
  isSuperAdmin: boolean;
}

/**
 * Resolves effective permissions for a user in a given tenant / resource context.
 * Precedence:
 *   1. users.systemRole === 'SUPER_ADMIN' -> full permission set (unless explicitly denied)
 *   2. Active (non-expired) user_role_assignments matching platform, organization, or resource scope
 *   3. Active permission_overrides (explicit DENY always overrides ALLOW)
 */
export async function resolveUserPermissions(
  db: Database,
  ctx: RbacContext
): Promise<ResolvedPermissions> {
  const now = new Date();

  const [userRow] = await db
    .select({
      systemRole: users.systemRole,
      status: users.status,
      banned: users.banned,
    })
    .from(users)
    .where(eq(users.id, ctx.userId))
    .limit(1);

  if (!userRow || userRow.banned || userRow.status !== "ACTIVE") {
    return {
      roles: [],
      permissions: new Set<PermissionKey>(),
      isSuperAdmin: false,
    };
  }

  const isSuperAdmin = userRow.systemRole === "SUPER_ADMIN";
  const effective = new Set<PermissionKey>(
    isSuperAdmin ? PERMISSION_KEYS : []
  );

  // Scope filter: platform-wide assignments (orgId IS NULL and resourceId IS NULL)
  // OR matching orgId (with resourceId IS NULL)
  // OR matching specific resource (resourceType + resourceId)
  const scopeConditions = [
    and(
      isNull(userRoleAssignments.organizationId),
      isNull(userRoleAssignments.resourceId)
    ),
  ];

  if (ctx.organizationId) {
    scopeConditions.push(
      and(
        eq(userRoleAssignments.organizationId, ctx.organizationId),
        isNull(userRoleAssignments.resourceId)
      )
    );
  }

  if (ctx.resourceType && ctx.resourceId) {
    scopeConditions.push(
      and(
        eq(userRoleAssignments.resourceType, ctx.resourceType),
        eq(userRoleAssignments.resourceId, ctx.resourceId)
      )
    );
  }

  const roleRows = await db
    .select({
      roleSlug: roles.slug,
      permissionKey: permissions.key,
    })
    .from(userRoleAssignments)
    .innerJoin(roles, eq(userRoleAssignments.roleId, roles.id))
    .leftJoin(rolePermissions, eq(roles.id, rolePermissions.roleId))
    .leftJoin(permissions, eq(rolePermissions.permissionId, permissions.id))
    .where(
      and(
        eq(userRoleAssignments.userId, ctx.userId),
        or(
          isNull(userRoleAssignments.expiresAt),
          gt(userRoleAssignments.expiresAt, now)
        ),
        or(...scopeConditions)
      )
    );

  const roleSlugs = new Set<string>();
  for (const row of roleRows) {
    roleSlugs.add(row.roleSlug);
    if (row.permissionKey) {
      effective.add(row.permissionKey as PermissionKey);
    }
  }

  // Apply explicit user overrides (ALLOW then DENY so DENY always wins)
  const overrideScopeConditions = [
    and(
      isNull(permissionOverrides.organizationId),
      isNull(permissionOverrides.resourceId)
    ),
  ];
  if (ctx.organizationId) {
    overrideScopeConditions.push(
      and(
        eq(permissionOverrides.organizationId, ctx.organizationId),
        isNull(permissionOverrides.resourceId)
      )
    );
  }
  if (ctx.resourceType && ctx.resourceId) {
    overrideScopeConditions.push(
      and(
        eq(permissionOverrides.resourceType, ctx.resourceType),
        eq(permissionOverrides.resourceId, ctx.resourceId)
      )
    );
  }

  const overrides = await db
    .select({
      effect: permissionOverrides.effect,
      permissionKey: permissions.key,
    })
    .from(permissionOverrides)
    .innerJoin(permissions, eq(permissionOverrides.permissionId, permissions.id))
    .where(
      and(
        eq(permissionOverrides.userId, ctx.userId),
        or(
          isNull(permissionOverrides.expiresAt),
          gt(permissionOverrides.expiresAt, now)
        ),
        or(...overrideScopeConditions)
      )
    );

  for (const ov of overrides) {
    if (ov.effect === "ALLOW") {
      effective.add(ov.permissionKey as PermissionKey);
    }
  }
  for (const ov of overrides) {
    if (ov.effect === "DENY") {
      effective.delete(ov.permissionKey as PermissionKey);
    }
  }

  return {
    roles: Array.from(roleSlugs),
    permissions: effective,
    isSuperAdmin,
  };
}

/**
 * Convenience helper for Hono route guards
 */
export async function hasPermission(
  db: Database,
  ctx: RbacContext,
  required: PermissionKey | PermissionKey[]
): Promise<boolean> {
  const resolved = await resolveUserPermissions(db, ctx);
  const requiredList = Array.isArray(required) ? required : [required];
  return requiredList.every((perm) => resolved.permissions.has(perm));
}
