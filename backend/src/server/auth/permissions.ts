import { ROLES } from "@/lib/constants";
import type { UserRole } from "@/server/validators/user.schema";

export const USER_PERMISSIONS = {
  READ_USERS: "users:read",
  CREATE_USERS: "users:create",
  UPDATE_USERS: "users:update",
  MANAGE_ADMIN_ROLES: "users:manage_admin_roles",
} as const;

export type UserPermission =
  (typeof USER_PERMISSIONS)[keyof typeof USER_PERMISSIONS];

const rolePermissions: Record<UserRole, readonly UserPermission[]> = {
  SUPER_ADMIN: [
    USER_PERMISSIONS.READ_USERS,
    USER_PERMISSIONS.CREATE_USERS,
    USER_PERMISSIONS.UPDATE_USERS,
    USER_PERMISSIONS.MANAGE_ADMIN_ROLES,
  ],
  ADMIN: [
    USER_PERMISSIONS.READ_USERS,
    USER_PERMISSIONS.CREATE_USERS,
    USER_PERMISSIONS.UPDATE_USERS,
  ],
  HOD: [],
  LECTURER: [],
  ACADEMIC_OFFICER: [],
  STUDENT: [],
};

export function getRolePermissions(role: string): UserPermission[] {
  const knownRole = ROLES.find((candidate) => candidate === role);
  return knownRole ? [...rolePermissions[knownRole]] : [];
}

export function hasRequiredRole(userRole: string, allowedRoles: readonly string[]): boolean {
  return allowedRoles.includes(userRole);
}
