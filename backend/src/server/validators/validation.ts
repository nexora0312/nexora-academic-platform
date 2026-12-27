import { z, type ZodType } from "zod";
import { BadRequestError, ValidationError, type ValidationErrorDetail } from "@/server/errors/app-error";

export const uuidSchema = z.uuid();
export const emailSchema = z.email().max(255);
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export function zodFieldErrors(error: z.ZodError): ValidationErrorDetail[] {
  return error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join(".") : "_root",
    message: issue.message,
  }));
}

export function validate<T extends ZodType>(
  schema: T,
  input: unknown,
): z.infer<T> {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    throw new ValidationError(zodFieldErrors(parsed.error));
  }
  return parsed.data;
}

export async function validateJsonBody<T extends ZodType>(
  request: Request,
  schema: T,
): Promise<z.infer<T>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new BadRequestError("Request body must be valid JSON.");
    }
    throw error;
  }
  return validate(schema, body);
}

export function validateQuery<T extends ZodType>(
  request: Request,
  schema: T,
): z.infer<T> {
  return validate(schema, Object.fromEntries(new URL(request.url).searchParams));
}

export async function validateParams<T extends ZodType>(
  params: Promise<Record<string, string>>,
  schema: T,
): Promise<z.infer<T>> {
  return validate(schema, await params);
}
