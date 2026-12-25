import { z } from "zod";

export const academicStatusSchema = z.enum(["ACTIVE", "INACTIVE"]);

export const departmentIdSchema = z.uuid();
export const courseIdSchema = z.uuid();

export const createDepartmentSchema = z
  .object({
    departmentCode: z.string().trim().min(1).max(20),
    departmentName: z.string().trim().min(1).max(150),
    description: z.string().trim().max(5000).optional(),
  })
  .strict();

export const updateDepartmentSchema = z
  .object({
    departmentName: z.string().trim().min(1).max(150).optional(),
    description: z.string().trim().max(5000).optional(),
  })
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: "Provide at least one field to update.",
  });

export const departmentStatusSchema = z
  .object({
    status: academicStatusSchema.optional(),
    isActive: z.boolean().optional(),
  })
  .strict()
  .refine(
    (value) => value.status !== undefined || value.isActive !== undefined,
    { message: "Provide status or isActive." },
  );

export const createCourseSchema = z
  .object({
    departmentId: z.uuid(),
    courseCode: z.string().trim().min(1).max(30),
    courseName: z.string().trim().min(1).max(200),
    description: z.string().trim().max(5000).optional(),
  })
  .strict();

export const updateCourseSchema = z
  .object({
    departmentId: z.uuid().optional(),
    courseName: z.string().trim().min(1).max(200).optional(),
    description: z.string().trim().max(5000).optional(),
  })
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: "Provide at least one field to update.",
  });

export const courseStatusSchema = departmentStatusSchema;

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(150).optional(),
  status: academicStatusSchema.optional(),
});

export const departmentListSchema = paginationSchema;
export const courseListSchema = paginationSchema.extend({
  departmentId: z.uuid().optional(),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
export type UpdateDepartmentInput = z.infer<typeof updateDepartmentSchema>;
export type DepartmentStatusInput = z.infer<typeof departmentStatusSchema>;
export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
export type CourseStatusInput = z.infer<typeof courseStatusSchema>;
export type DepartmentListInput = z.infer<typeof departmentListSchema>;
export type CourseListInput = z.infer<typeof courseListSchema>;
