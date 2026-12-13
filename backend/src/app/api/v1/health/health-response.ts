import { NextResponse } from "next/server";
import { errorResponse, successResponse } from "@/lib/api-response";
import { logger } from "@/lib/logger";
import { prisma } from "@/lib/prisma";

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
    return NextResponse.json(errorResponse("Database unavailable"), {
      status: 503,
      headers: noStoreHeaders,
    });
  }
}
