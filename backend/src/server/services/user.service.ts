import { Prisma } from "@prisma/client";
import { hashPassword } from "@/server/auth/password";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  ValidationError,
} from "@/server/errors/app-error";
import { userRepository } from "@/server/repositories/user.repository";
import type {
  CreateUserInput,
  UpdateUserInput,
  UserListInput,
} from "@/server/validators/user.schema";

export type UserActor = { id: string; role: string };

export function assertCanManageRole(
  actorRole: string,
  targetRole: string,
): void {
  if (
    actorRole !== "SUPER_ADMIN" &&
    (targetRole === "SUPER_ADMIN" || targetRole === "ADMIN")
  ) {
    throw new ForbiddenError("Only a super administrator can manage administrator roles.");
  }
}

function handleUniqueConstraint(error: unknown): never {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    throw new ConflictError("A user with this email already exists.");
  }
  throw error;
}

export const userService = {
  async listUsers(input: UserListInput) {
    const result = await userRepository.list(input);
    return {
      items: result.items,
      meta: {
        page: input.page,
        limit: input.limit,
        total: result.total,
      },
    };
  },

  async getUser(id: string) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError("User not found.");
    }
    return user;
  },

  async createUser(input: CreateUserInput, actor: UserActor) {
    assertCanManageRole(actor.role, input.roleName);
    const role = await userRepository.findRoleByName(input.roleName);
    if (!role) {
      throw new ValidationError([{ field: "roleName", message: "The requested role has not been seeded." }]);
    }

    try {
      const passwordHash = await hashPassword(input.password);
      return await userRepository.create(input, role.id, passwordHash);
    } catch (error) {
      handleUniqueConstraint(error);
    }
  },

  async updateUser(id: string, input: UpdateUserInput, actor: UserActor) {
    const existing = await this.getUser(id);
    assertCanManageRole(actor.role, existing.role.name);

    if (
      actor.id === id &&
      (input.isActive === false || input.roleName !== undefined)
    ) {
      throw new ForbiddenError("You cannot disable or change the role of your own account.");
    }

    let roleId: string | undefined;
    if (input.roleName !== undefined) {
      assertCanManageRole(actor.role, input.roleName);
      const role = await userRepository.findRoleByName(input.roleName);
      if (!role) {
        throw new ValidationError([{ field: "roleName", message: "The requested role has not been seeded." }]);
      }
      roleId = role.id;
    }

    try {
      return await userRepository.update(id, input, roleId);
    } catch (error) {
      handleUniqueConstraint(error);
    }
  },
};
