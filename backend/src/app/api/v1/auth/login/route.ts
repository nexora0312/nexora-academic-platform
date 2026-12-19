import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { AppError } from "@/server/errors/app-error";
import { handleApiError } from "@/server/errors/error-handler";
import {
  createCsrfToken,
  setCsrfCookie,
  setSessionCookie,
} from "@/server/auth/session-cookie";
import { assertTrustedOrigin } from "@/server/middleware/authorize";
import { consumeRateLimit, resetRateLimit } from "@/server/middleware/rate-limit";
import { authService } from "@/server/services/auth.service";
import { loginSchema } from "@/server/validators/auth.schema";

const LOGIN_RATE_LIMIT = { maxAttempts: 5, windowMs: 15 * 60 * 1000 };

async function readJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AppError("Request body must be valid JSON.", 400);
    }
    throw error;
  }
}

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);
    const body = await readJsonBody(request);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError(
        "Login data is invalid.",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      );
    }

    const rateLimitKey = `login:${parsed.data.email}:${request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"}`;
    const rateLimit = consumeRateLimit(rateLimitKey, LOGIN_RATE_LIMIT);
    if (!rateLimit.allowed) {
      throw new AppError(
        "Too many login attempts. Try again later.",
        429,
        [],
      );
    }

    const result = await authService.login(parsed.data);
    resetRateLimit(rateLimitKey);
    const response = NextResponse.json(
      successResponse(result.user, "Signed in"),
    );
    setSessionCookie(response, result.sessionId, result.expiresAt);
    setCsrfCookie(response, createCsrfToken());
    return response;
  } catch (error) {
    return handleApiError(error);
  }
}
