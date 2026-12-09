import type { UserRole } from "../schemas/user.schema";

export type User = {
  id: string;
  name?: string | null;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
  role: {
    id: string;
    name: UserRole;
  };
  createdAt: string;
  updatedAt: string;
};

export type CreateUserInput = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  roleName: UserRole;
  isActive: boolean;
};

export type UpdateUserInput = {
  email?: string;
  roleName?: UserRole;
  isActive?: boolean;
};

export type ApiEnvelope<T> = {
  success: true;
  message: string;
  data: T;
  meta: unknown;
};
