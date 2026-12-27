import { describe, expect, it } from "vitest";
import { z } from "zod";
import { handleApiError } from "../../../backend/src/server/errors/error-handler";
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  ServiceUnavailableError,
  TooManyRequestsError,
  UnauthenticatedError,
  ValidationError,
} from "../../../backend/src/server/errors/app-error";
import {
  emailSchema,
  paginationSchema,
  uuidSchema,
  validate,
} from "../../../backend/src/server/validators/validation";

describe("Reusable validation and error handling", () => {
  it("validates email, UUID, and pagination inputs", () => {
    expect(emailSchema.parse("person@example.com")).toBe("person@example.com");
    expect(
      uuidSchema.parse("550e8400-e29b-41d4-a716-446655440000"),
    ).toBe("550e8400-e29b-41d4-a716-446655440000");
    expect(paginationSchema.parse({ page: "2", limit: "25" })).toEqual({
      page: 2,
      limit: 25,
    });
  });

  it("returns field errors for Zod validation failures", () => {
    const schema = z.object({ email: emailSchema });
    try {
      validate(schema, { email: "not-an-email" });
      throw new Error("Validation should have failed");
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationError);
      expect((error as ValidationError).statusCode).toBe(422);
      expect((error as ValidationError).errors).toEqual([
        { field: "email", message: expect.any(String) },
      ]);
    }
  });

  it("maps application errors to the standard response envelope", async () => {
    const cases = [
      [new UnauthenticatedError(), 401],
      [new ForbiddenError(), 403],
      [new NotFoundError(), 404],
      [new ConflictError(), 409],
      [new TooManyRequestsError(), 429],
      [new ServiceUnavailableError(), 503],
    ] as const;

    for (const [error, status] of cases) {
      const response = handleApiError(error);
      expect(response.status).toBe(status);
      expect(await response.json()).toMatchObject({
        success: false,
        data: null,
      });
    }
  });
});
