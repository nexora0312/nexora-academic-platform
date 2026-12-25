import { describe, expect, it } from "vitest";
import {
  createCourseSchema,
  createDepartmentSchema,
  courseStatusSchema,
  departmentStatusSchema,
  updateCourseSchema,
  updateDepartmentSchema,
} from "../../../backend/src/server/validators/academic.schema";

const uuid = "550e8400-e29b-41d4-a716-446655440000";

describe("academic schemas", () => {
  it("validates department create and update payloads", () => {
    expect(
      createDepartmentSchema.parse({
        departmentCode: "IT",
        departmentName: "Information Technology",
        description: "Information Technology Department",
      }),
    ).toMatchObject({ departmentCode: "IT" });
    expect(updateDepartmentSchema.parse({ departmentName: "Updated" }))
      .toEqual({ departmentName: "Updated" });
    expect(updateDepartmentSchema.safeParse({}).success).toBe(false);
  });

  it("validates course create and update payloads", () => {
    expect(
      createCourseSchema.parse({
        departmentId: uuid,
        courseCode: "HNDIT",
        courseName: "Higher National Diploma in IT",
      }),
    ).toMatchObject({ departmentId: uuid, courseCode: "HNDIT" });
    expect(updateCourseSchema.parse({ departmentId: uuid })).toEqual({
      departmentId: uuid,
    });
  });

  it("accepts valid statuses and rejects invalid statuses", () => {
    expect(departmentStatusSchema.parse({ status: "ACTIVE" })).toEqual({
      status: "ACTIVE",
    });
    expect(courseStatusSchema.parse({ isActive: false })).toEqual({
      isActive: false,
    });
    expect(departmentStatusSchema.safeParse({ status: "PENDING" }).success)
      .toBe(false);
  });
});
