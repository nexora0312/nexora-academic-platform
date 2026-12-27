import type { ApiErrorResponse, ApiMeta } from "@/types/api";

export type ApiSuccess<T = unknown, M = unknown> = {
  success: true;
  message: string;
  data: T;
  meta: M;
};

export type ApiError = ApiErrorResponse;

export function successResponse<T, M extends ApiMeta = ApiMeta>(
  data: T,
  message = "Request completed successfully",
  meta: M | null = null,
): ApiSuccess<T, M | null> {
  return { success: true, message, data, meta };
}

export function errorResponse(
  message = "Request failed",
  errors: unknown[] = [],
  meta: ApiMeta | null = null,
): ApiError {
  return { success: false, message, data: null, errors, meta };
}
