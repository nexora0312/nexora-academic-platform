import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { TooManyRequestsError } from "@/server/errors/app-error";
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
import { validateJsonBody } from "@/server/validators/validation";

const LOGIN_RATE_LIMIT = { maxAttempts: 5, windowMs: 15 * 60 * 1000 };

export async function POST(request: Request) {
  try {
    assertTrustedOrigin(request);
    const input = await validateJsonBody(request, loginSchema);

    const rateLimitKey = `login:${input.email}:${request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"}`;
    const rateLimit = consumeRateLimit(rateLimitKey, LOGIN_RATE_LIMIT);
    if (!rateLimit.allowed) {
      throw new TooManyRequestsError(
        "Too many login attempts. Try again later.",
      );
    }

    const result = await authService.login(input);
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
