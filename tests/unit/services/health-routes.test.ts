import { beforeEach, describe, expect, it, vi } from "vitest";

const { queryRaw, loggerError } = vi.hoisted(() => ({
  queryRaw: vi.fn(),
  loggerError: vi.fn(),
}));

vi.mock("@/lib/prisma", () => ({
  prisma: { $queryRaw: queryRaw },
}));

vi.mock("@/lib/logger", () => ({
  logger: { error: loggerError, info: vi.fn() },
}));

import { GET as healthRoute } from "../../../backend/src/app/api/v1/health/route";
import { GET as liveRoute } from "../../../backend/src/app/api/v1/health/live/route";
import { GET as readyRoute } from "../../../backend/src/app/api/v1/health/ready/route";

describe("health API routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryRaw.mockResolvedValue(1);
  });

  it("reports liveness without checking the database", async () => {
    const response = await liveRoute();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toMatchObject({
      success: true,
      message: "Campus360 API is live",
      data: { status: "ok" },
    });
    expect(body.data.timestamp).toEqual(expect.any(String));
    expect(queryRaw).not.toHaveBeenCalled();
  });

  it("reports readiness when the database query succeeds", async () => {
    const response = await readyRoute();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toMatchObject({
      success: true,
      message: "Campus360 API is available",
      data: { status: "ok" },
    });
    expect(queryRaw).toHaveBeenCalledOnce();
  });

  it("returns 503 without leaking database errors when readiness fails", async () => {
    queryRaw.mockRejectedValue(new Error("sensitive database details"));

    const response = await readyRoute();
    const body = await response.json();

    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body).toMatchObject({
      success: false,
      message: "Database unavailable",
    });
    expect(JSON.stringify(body)).not.toContain("sensitive database details");
    expect(loggerError).toHaveBeenCalledWith("API health check failed", {
      errorName: "Error",
    });
  });

  it("keeps the existing health endpoint as a readiness alias", async () => {
    const response = await healthRoute();

    expect(response.status).toBe(200);
    expect(queryRaw).toHaveBeenCalledOnce();
  });
});
