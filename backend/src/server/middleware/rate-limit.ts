type RateLimitEntry = {
  attempts: number;
  resetAt: number;
};

const attemptsByKey = new Map<string, RateLimitEntry>();

export type RateLimitConfig = {
  maxAttempts: number;
  windowMs: number;
};

export function consumeRateLimit(
  key: string,
  config: RateLimitConfig,
  now = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  const current = attemptsByKey.get(key);
  if (!current || current.resetAt <= now) {
    attemptsByKey.set(key, {
      attempts: 1,
      resetAt: now + config.windowMs,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.attempts >= config.maxAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.attempts += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit(key: string): void {
  attemptsByKey.delete(key);
}
