import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { errorResponse } from "@/lib/api-response";
import { logger } from "@/lib/logger";
import {
  AppError,
  ConflictError,
  NotFoundError,
  ServiceUnavailableError,
  ValidationError,
} from "./app-error";

function mapPrismaError(error: unknown): AppError | null {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    return new ConflictError("A duplicate record already exists.");
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2025"
  ) {
    return new NotFoundError("Resource not found.");
  }
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2003"
  ) {
    return new ValidationError(
      [{ field: "_root", message: "A related record does not exist." }],
      "Invalid related record",
    );
  }
  if (
    (error instanceof Prisma.PrismaClientKnownRequestError &&
      ["P1001", "P1002", "P1017", "P2024"].includes(error.code)) ||
    error instanceof Prisma.PrismaClientInitializationError ||
    error instanceof Prisma.PrismaClientRustPanicError
  ) {
    return new ServiceUnavailableError(
      "The database service is temporarily unavailable.",
    );
  }
  return null;
}

export function handleApiError(error: unknown) {
  const mappedError = error instanceof AppError ? error : mapPrismaError(error);
  if (mappedError) {
    return NextResponse.json(errorResponse(mappedError.message, mappedError.errors), {
      status: mappedError.statusCode,
    });
  }
  logger.error("Unhandled API error", {
    errorName: error instanceof Error ? error.name : "UnknownError",
  });
  return NextResponse.json(errorResponse("Internal server error"), { status: 500 });
}
