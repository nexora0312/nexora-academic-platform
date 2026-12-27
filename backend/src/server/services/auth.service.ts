import { randomBytes } from "node:crypto";
import { authenticateRequest } from "@/server/middleware/authenticate";
import { userRepository } from "@/server/repositories/user.repository";
import { hashPassword, verifyPassword } from "@/server/auth/password";
import { createSessionExpiry, readSessionId } from "@/server/auth/session";
import { UnauthenticatedError } from "@/server/errors/app-error";
import type { LoginInput } from "@/server/validators/auth.schema";

let dummyPasswordHash: Promise<string> | undefined;

function getDummyPasswordHash(): Promise<string> {
  dummyPasswordHash ??= hashPassword(randomBytes(32).toString("hex"));
  return dummyPasswordHash;
}

export const authService = {
  async login(input: LoginInput) {
    await userRepository.deleteExpiredSessions();
    const account = await userRepository.findUserForAuthentication(input.email);
    const passwordHash =
      account?.passwordHash ?? (await getDummyPasswordHash());
    const passwordMatches = await verifyPassword(input.password, passwordHash);

    if (!account || account.status !== "ACTIVE" || !passwordMatches) {
      throw new UnauthenticatedError("Invalid email or password.");
    }

    const expiresAt = createSessionExpiry();
    const session = await userRepository.createSession(account.id, expiresAt);
    const name = `${account.firstName} ${account.lastName}`.trim();

    return {
      sessionId: session.id,
      expiresAt: session.expiresAt,
      user: {
        id: account.id,
        email: account.email,
        name,
        role: account.role.name,
      },
    };
  },

  async logout(request: Request): Promise<void> {
    const sessionId = readSessionId(request);
    if (sessionId) {
      await userRepository.deleteSession(sessionId);
    }
  },

  async getCurrentUser(request: Request) {
    const authentication = await authenticateRequest(request);
    if (!authentication.authenticated) {
      throw new UnauthenticatedError(authentication.message);
    }

    const user = await userRepository.findById(authentication.userId);
    if (!user || !user.isActive) {
      throw new UnauthenticatedError("Authentication required.");
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role.name,
    };
  },
};
