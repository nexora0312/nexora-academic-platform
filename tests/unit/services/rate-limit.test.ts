import { describe, expect, it } from "vitest";
import { consumeRateLimit } from "../../../backend/src/server/middleware/rate-limit";

describe("login rate limiting", () => {
  it("allows a bounded number of attempts in a time window", () => {
    const config = { maxAttempts: 2, windowMs: 60_000 };

    expect(consumeRateLimit("user@example.com:127.0.0.1", config, 1_000)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
    expect(consumeRateLimit("user@example.com:127.0.0.1", config, 2_000)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
    expect(consumeRateLimit("user@example.com:127.0.0.1", config, 3_000)).toMatchObject({
      allowed: false,
    });
  });

  it("starts a fresh window after expiry", () => {
    const config = { maxAttempts: 1, windowMs: 100 };

    expect(consumeRateLimit("fresh-key", config, 1_000).allowed).toBe(true);
    expect(consumeRateLimit("fresh-key", config, 1_001).allowed).toBe(false);
    expect(consumeRateLimit("fresh-key", config, 1_101).allowed).toBe(true);
  });
});
