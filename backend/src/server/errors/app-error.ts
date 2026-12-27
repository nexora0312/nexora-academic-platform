export class AppError extends Error {
  constructor(
    message: string,
    public readonly statusCode = 500,
    public readonly errors: unknown[] = [],
  ) {
    super(message);
    this.name = "AppError";
  }
}

export type ValidationErrorDetail = {
  field: string;
  message: string;
};

export class BadRequestError extends AppError {
  constructor(message = "Bad request", errors: unknown[] = []) {
    super(message, 400, errors);
    this.name = "BadRequestError";
  }
}

export class UnauthenticatedError extends AppError {
  constructor(message = "Authentication required") {
    super(message, 401);
    this.name = "UnauthenticatedError";
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "You do not have permission to perform this action") {
    super(message, 403);
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(message, 404);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends AppError {
  constructor(message = "The request conflicts with existing data", errors: unknown[] = []) {
    super(message, 409, errors);
    this.name = "ConflictError";
  }
}

export class ValidationError extends AppError {
  constructor(
    errors: ValidationErrorDetail[],
    message = "Validation failed",
  ) {
    super(message, 422, errors);
    this.name = "ValidationError";
  }
}

export class TooManyRequestsError extends AppError {
  constructor(message = "Too many requests") {
    super(message, 429);
    this.name = "TooManyRequestsError";
  }
}

export class InternalServerError extends AppError {
  constructor(message = "Internal server error") {
    super(message, 500);
    this.name = "InternalServerError";
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message = "Service unavailable") {
    super(message, 503);
    this.name = "ServiceUnavailableError";
  }
}
