import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const {
  assertTrustedMutation,
  requireUser,
  createDepartment,
  createCourse,
  listDepartments,
  listCourses,
} = vi.hoisted(() => ({
  assertTrustedMutation: vi.fn(),
  requireUser: vi.fn(),
  createDepartment: vi.fn(),
  createCourse: vi.fn(),
  listDepartments: vi.fn(),
  listCourses: vi.fn(),
}));

vi.mock("@/server/middleware/authorize", () => ({
  assertTrustedMutation,
  requireUser,
}));

vi.mock("@/server/services/academic.service", () => ({
  departmentService: {
    createDepartment,
    listDepartments,
  },
  courseService: {
    createCourse,
    listCourses,
  },
}));

import { POST as createDepartmentRoute } from "../../../backend/src/app/api/v1/departments/route";
import { POST as createCourseRoute } from "../../../backend/src/app/api/v1/courses/route";
import { AppError } from "../../../backend/src/server/errors/app-error";

describe("academic API routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("FRONTEND_URL", "http://localhost:3000");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("rejects invalid department create payloads before calling Prisma", async () => {
    requireUser.mockResolvedValue({ id: "user-1", role: "ADMIN" });

    const response = await createDepartmentRoute(
      new Request("http://localhost:3001/api/v1/departments", {
        method: "POST",
        headers: {
          origin: "http://localhost:3000",
          "content-type": "application/json",
        },
        body: JSON.stringify({ departmentCode: "", departmentName: "" }),
      }),
    );

    expect(response.status).toBe(400);
    expect(createDepartment).not.toHaveBeenCalled();
  });

  it("creates a department through the service", async () => {
    requireUser.mockResolvedValue({ id: "user-1", role: "ADMIN" });
    createDepartment.mockResolvedValue({
      id: "550e8400-e29b-41d4-a716-446655440000",
      departmentCode: "IT",
      departmentName: "Information Technology",
    });

    const response = await createDepartmentRoute(
      new Request("http://localhost:3001/api/v1/departments", {
        method: "POST",
        headers: {
          origin: "http://localhost:3000",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          departmentCode: "IT",
          departmentName: "Information Technology",
          description: "Information Technology Department",
        }),
      }),
    );

    expect(response.status).toBe(201);
    expect(createDepartment).toHaveBeenCalledOnce();
  });

  it("rejects invalid course department references before creating", async () => {
    requireUser.mockResolvedValue({ id: "user-1", role: "ADMIN" });

    const response = await createCourseRoute(
      new Request("http://localhost:3001/api/v1/courses", {
        method: "POST",
        headers: {
          origin: "http://localhost:3000",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          departmentId: "not-a-uuid",
          courseCode: "HNDIT",
          courseName: "Higher National Diploma in IT",
        }),
      }),
    );

    expect(response.status).toBe(400);
    expect(createCourse).not.toHaveBeenCalled();
  });

  it("blocks HOD mutation at the authorization layer", async () => {
    requireUser.mockRejectedValue(
      new AppError("You do not have permission to manage academic structure.", 403),
    );

    const response = await createDepartmentRoute(
      new Request("http://localhost:3001/api/v1/departments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          departmentCode: "IT",
          departmentName: "Information Technology",
        }),
      }),
    );

    expect(response.status).toBe(403);
    expect(createDepartment).not.toHaveBeenCalled();
  });
});
