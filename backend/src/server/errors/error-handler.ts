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

function getPrismaErrorCode(error: unknown): string | null {
  if (typeof error !== "object" || error === null || !("code" in error)) {
    return null;
  }
  return typeof error.code === "string" ? error.code : null;
}

function getPrismaMeta(error: unknown): Record<string, unknown> | null {
  if (typeof error !== "object" || error === null || !("meta" in error)) {
    return null;
  }
  return typeof error.meta === "object" && error.meta !== null
    ? (error.meta as Record<string, unknown>)
    : null;
}

export function mapPrismaError(error: unknown): AppError | null {
  const code = getPrismaErrorCode(error);

  if (
    code === "P2002" ||
    (error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002")
  ) {
    const target = getPrismaMeta(error)?.target;
    const field =
      typeof target === "string"
        ? target
        : Array.isArray(target) && typeof target[0] === "string"
          ? target[0]
          : "_root";
    return new ConflictError("A duplicate record already exists.", [
      { field, message: "This value must be unique." },
    ]);
  }
  if (
    code === "P2025" ||
    (error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025")
  ) {
    return new NotFoundError("Resource not found.");
  }
  if (
    code === "P2003" ||
    (error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2003")
  ) {
    const field = getPrismaMeta(error)?.field_name;
    return new ValidationError(
      [
        {
          field: typeof field === "string" ? field : "_root",
          message: "A related record does not exist.",
        },
      ],
      "Invalid related record",
    );
  }
  const connectionCodes = new Set([
    "P1000",
    "P1001",
    "P1002",
    "P1008",
    "P1017",
    "P2024",
  ]);
  if (
    connectionCodes.has(code ?? "") ||
    error instanceof Prisma.PrismaClientInitializationError ||
    error instanceof Prisma.PrismaClientRustPanicError ||
    (error instanceof Error &&
      (error.name === "PrismaClientInitializationError" ||
        error.name === "PrismaClientRustPanicError"))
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
