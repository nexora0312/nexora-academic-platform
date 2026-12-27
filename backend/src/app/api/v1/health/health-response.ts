import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { logger } from "@/lib/logger";
import { prisma } from "@/lib/prisma";
import { ServiceUnavailableError } from "@/server/errors/app-error";
import { handleApiError } from "@/server/errors/error-handler";

const noStoreHeaders = { "Cache-Control": "no-store" };

export function liveResponse() {
  return NextResponse.json(
    successResponse(
      { status: "ok", timestamp: new Date().toISOString() },
      "Campus360 API is live",
    ),
    { headers: noStoreHeaders },
  );
}

export async function readinessResponse() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      successResponse(
        { status: "ok", timestamp: new Date().toISOString() },
        "Campus360 API is available",
      ),
      { headers: noStoreHeaders },
    );
  } catch (error) {
    logger.error("API health check failed", {
      errorName: error instanceof Error ? error.name : "UnknownError",
    });
    const response = handleApiError(
      new ServiceUnavailableError("Database unavailable"),
    );
    response.headers.set("Cache-Control", "no-store");
    return response;
  }
}
