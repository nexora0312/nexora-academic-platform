import { describe, expect, it } from "vitest";
import { z } from "zod";
import {
  ConflictError,
  NotFoundError,
  ServiceUnavailableError,
  UnauthenticatedError,
  ForbiddenError,
  TooManyRequestsError,
  BadRequestError,
  ValidationError,
} from "./app-error";
import { handleApiError, mapPrismaError } from "./error-handler";
import {
  emailSchema,
  paginationSchema,
  uuidSchema,
  validate,
  validateJsonBody,
} from "../validators/validation";

describe("Prisma and API error handling", () => {
  it("maps duplicate, missing, foreign-key, and connection errors", () => {
    expect(
      mapPrismaError({ code: "P2002", meta: { target: ["email"] } }),
    ).toBeInstanceOf(ConflictError);
    expect(mapPrismaError({ code: "P2025" })).toBeInstanceOf(NotFoundError);
    expect(mapPrismaError({ code: "P2003" })).toBeInstanceOf(ValidationError);
    expect(mapPrismaError({ code: "P1001" })).toBeInstanceOf(
      ServiceUnavailableError,
    );
  });

  it("returns a safe internal-server response for unexpected errors", async () => {
    const response = handleApiError(
      new Error("mysql://user:password@private-host/database"),
    );

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      success: false,
      message: "Internal server error",
      data: null,
      errors: [],
      meta: null,
    });
  });

  it("maps a duplicate Prisma error to the standard conflict envelope", async () => {
    const response = handleApiError({
      code: "P2002",
      meta: { target: ["email"] },
    });
    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body).toMatchObject({
      success: false,
      message: "A duplicate record already exists.",
      data: null,
      meta: null,
    });
  });

  it("validates missing fields, email, UUID, and pagination inputs", () => {
    const schema = z.object({
      email: emailSchema,
      id: uuidSchema,
    });

    expect(schema.safeParse({}).success).toBe(false);
    expect(schema.safeParse({
      email: "not-an-email",
      id: "not-a-uuid",
    }).success).toBe(false);
    expect(paginationSchema.safeParse({ page: 0, limit: 101 }).success).toBe(false);
    const pagination = paginationSchema.safeParse({ page: "2", limit: "25" });
    expect(pagination.success).toBe(true);
    if (pagination.success) {
      expect(pagination.data).toEqual({ page: 2, limit: 25 });
    }
  });

  it("returns 422 field details for Zod validation failures", () => {
    const schema = z.object({ email: emailSchema });

    expect(() => validate(schema, { email: "invalid" })).toThrow(ValidationError);
    try {
      validate(schema, { email: "invalid" });
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError);
      expect((error as ValidationError).errors).toEqual([
        { field: "email", message: expect.any(String) },
      ]);
    }
  });

  it("returns 400 for malformed JSON bodies", async () => {
    const request = new Request("http://localhost/api/v1/test", {
      method: "POST",
      body: "{",
    });

    await expect(
      validateJsonBody(request, z.object({ email: emailSchema })),
    ).rejects.toBeInstanceOf(BadRequestError);
  });

  it("maps authentication, authorization, and rate-limit classes", async () => {
    const cases = [
      [new UnauthenticatedError(), 401],
      [new ForbiddenError(), 403],
      [new TooManyRequestsError(), 429],
    ] as const;

    for (const [error, status] of cases) {
      const response = handleApiError(error);
      expect(response.status).toBe(status);
    }
  });
});
