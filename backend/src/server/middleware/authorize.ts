import {
  ForbiddenError,
  UnauthenticatedError,
} from "@/server/errors/app-error";
import { CSRF_COOKIE_NAME } from "@/lib/constants";
import { authenticateRequest } from "@/server/middleware/authenticate";

export function authorizeRole(userRole: string, allowedRoles: readonly string[]): boolean {
  return allowedRoles.includes(userRole);
}

export async function requireUser(
  request: Request,
  allowedRoles: readonly string[],
  permissionMessage = "You do not have permission to manage users.",
) {
  const authentication = await authenticateRequest(request);
  if (!authentication.authenticated) {
    throw new UnauthenticatedError(authentication.message);
  }
  if (!authorizeRole(authentication.role, allowedRoles)) {
    throw new ForbiddenError(permissionMessage);
  }
  return { id: authentication.userId, role: authentication.role };
}

export function assertTrustedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    throw new ForbiddenError("A trusted request origin is required.");
  }

  const trustedOrigin = new URL(
    process.env.FRONTEND_URL ?? "http://localhost:3000",
  ).origin;
  if (origin !== trustedOrigin) {
    throw new ForbiddenError("This request origin is not allowed.");
  }
}

export function assertTrustedMutation(request: Request) {
  assertTrustedOrigin(request);

  const csrfCookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${CSRF_COOKIE_NAME}=`))
    ?.slice(CSRF_COOKIE_NAME.length + 1);
  const csrfHeader = request.headers.get("x-csrf-token");

  if (!csrfCookie || !csrfHeader || csrfCookie !== csrfHeader) {
    throw new ForbiddenError("A valid CSRF token is required.");
  }
}
