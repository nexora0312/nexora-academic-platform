import { ROLES } from "@/lib/constants";
import type { UserRole } from "@/server/validators/user.schema";

export const USER_PERMISSIONS = {
  READ_USERS: "users:read",
  CREATE_USERS: "users:create",
  UPDATE_USERS: "users:update",
  MANAGE_ADMIN_ROLES: "users:manage_admin_roles",
} as const;

export const ACADEMIC_PERMISSIONS = {
  READ_ACADEMIC_STRUCTURE: "academic_structure:read",
  MANAGE_ACADEMIC_STRUCTURE: "academic_structure:manage",
} as const;

export type UserPermission =
  | (typeof USER_PERMISSIONS)[keyof typeof USER_PERMISSIONS]
  | (typeof ACADEMIC_PERMISSIONS)[keyof typeof ACADEMIC_PERMISSIONS];

const rolePermissions: Record<UserRole, readonly UserPermission[]> = {
  SUPER_ADMIN: [
    USER_PERMISSIONS.READ_USERS,
    USER_PERMISSIONS.CREATE_USERS,
    USER_PERMISSIONS.UPDATE_USERS,
    USER_PERMISSIONS.MANAGE_ADMIN_ROLES,
    ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE,
    ACADEMIC_PERMISSIONS.MANAGE_ACADEMIC_STRUCTURE,
  ],
  ADMIN: [
    USER_PERMISSIONS.READ_USERS,
    USER_PERMISSIONS.CREATE_USERS,
    USER_PERMISSIONS.UPDATE_USERS,
    ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE,
    ACADEMIC_PERMISSIONS.MANAGE_ACADEMIC_STRUCTURE,
  ],
  HOD: [ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE],
  LECTURER: [ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE],
  ACADEMIC_OFFICER: [ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE],
  STUDENT: [ACADEMIC_PERMISSIONS.READ_ACADEMIC_STRUCTURE],
};

export function getRolePermissions(role: string): UserPermission[] {
  const knownRole = ROLES.find((candidate) => candidate === role);
  return knownRole ? [...rolePermissions[knownRole]] : [];
}

export function hasRequiredRole(userRole: string, allowedRoles: readonly string[]): boolean {
  return allowedRoles.includes(userRole);
}
