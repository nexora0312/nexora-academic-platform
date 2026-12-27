import { z } from "zod";
import { ROLES } from "@/lib/constants";
import { paginationSchema } from "@/server/validators/validation";

export const userRoleSchema = z.enum(ROLES);

export const createUserSchema = z
  .object({
    email: z.email().max(255).transform((email) => email.toLowerCase()),
    password: z.string().min(12).max(128),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    roleName: userRoleSchema,
    isActive: z.boolean().default(true),
  })
  .strict();

export const updateUserSchema = z
  .object({
    email: z
      .email()
      .max(255)
      .transform((email) => email.toLowerCase())
      .optional(),
    roleName: userRoleSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: "Provide at least one field to update.",
  });

export const userIdSchema = z.uuid();
export const userListSchema = paginationSchema.extend({
  search: z.string().trim().max(150).optional(),
  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  roleName: userRoleSchema.optional(),
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UserListInput = z.infer<typeof userListSchema>;
