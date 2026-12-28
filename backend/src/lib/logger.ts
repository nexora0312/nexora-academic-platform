type LogContext = Record<string, unknown>;

const SENSITIVE_KEY_PATTERN =
  /(password|passwd|secret|token|authorization|cookie|session|credential|api[_-]?key)/i;

function sanitizeLogValue(value: unknown, depth = 0): unknown {
  if (depth >= 4) {
    return "[redacted]";
  }
  if (typeof value === "string") {
    return value.length > 500 ? `${value.slice(0, 500)}...[truncated]` : value;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => sanitizeLogValue(item, depth + 1));
  }
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).slice(0, 50).map(([key, nestedValue]) => [
        key,
        SENSITIVE_KEY_PATTERN.test(key)
          ? "[redacted]"
          : sanitizeLogValue(nestedValue, depth + 1),
      ]),
    );
  }
  return value;
}

function sanitizeLogContext(context: LogContext): LogContext {
  return Object.fromEntries(
    Object.entries(context).map(([key, value]) => [
      key,
      SENSITIVE_KEY_PATTERN.test(key)
        ? "[redacted]"
        : sanitizeLogValue(value),
    ]),
  );
}

export const logger = {
  info(message: string, context?: LogContext) {
    console.info(message, sanitizeLogContext(context ?? {}));
  },
  error(message: string, context?: LogContext) {
    console.error(message, sanitizeLogContext(context ?? {}));
  },
};
