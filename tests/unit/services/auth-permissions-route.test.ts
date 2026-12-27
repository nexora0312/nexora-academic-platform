import { beforeEach, describe, expect, it, vi } from "vitest";

const { getCurrentUser } = vi.hoisted(() => ({
  getCurrentUser: vi.fn(),
}));

vi.mock("../../../backend/src/server/services/auth.service", () => ({
  authService: { getCurrentUser },
}));

import { GET as permissionsRoute } from "../../../backend/src/app/api/v1/auth/permissions/route";
import { AppError } from "../../../backend/src/server/errors/app-error";

describe("authentication permissions API route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns current user permissions for the existing role policy", async () => {
    getCurrentUser.mockResolvedValue({
      id: "user-1",
      email: "admin@example.com",
      name: "Admin",
      role: "ADMIN",
    });

    const response = await permissionsRoute(
      new Request("http://localhost:3001/api/v1/auth/permissions"),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toMatchObject({
      success: true,
      message: "Permissions retrieved",
      data: {
        role: "ADMIN",
        permissions: [
          "users:read",
          "users:create",
          "users:update",
          "academic_structure:read",
          "academic_structure:manage",
        ],
      },
    });
    expect(JSON.stringify(body)).not.toContain("user-1");
    expect(getCurrentUser).toHaveBeenCalledOnce();
  });

  it("grants privileged role management only to SUPER_ADMIN", async () => {
    getCurrentUser.mockResolvedValue({
      id: "user-1",
      email: "superadmin@example.com",
      name: null,
      role: "SUPER_ADMIN",
    });

    const response = await permissionsRoute(
      new Request("http://localhost:3001/api/v1/auth/permissions"),
    );
    const body = await response.json();

    expect(body.data.permissions).toContain("users:manage_admin_roles");
  });

  it("returns academic read permissions for academic roles", async () => {
    getCurrentUser.mockResolvedValue({
      id: "user-2",
      email: "student@example.com",
      name: "Student",
      role: "STUDENT",
    });

    const response = await permissionsRoute(
      new Request("http://localhost:3001/api/v1/auth/permissions"),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.data.permissions).toEqual([
      "academic_structure:read",
    ]);
  });

  it("requires an authenticated user", async () => {
    getCurrentUser.mockRejectedValue(
      new AppError("Authentication required.", 401),
    );

    const response = await permissionsRoute(
      new Request("http://localhost:3001/api/v1/auth/permissions"),
    );

    expect(response.status).toBe(401);
    expect(await response.json()).toMatchObject({
      success: false,
      message: "Authentication required.",
    });
  });
});
