import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { AppError } from "@/server/errors/app-error";
import { handleApiError } from "@/server/errors/error-handler";
import {
  assertTrustedMutation,
  requireUser,
} from "@/server/middleware/authorize";
import { courseService } from "@/server/services/academic.service";
import {
  courseListSchema,
  createCourseSchema,
} from "@/server/validators/academic.schema";

const ACADEMIC_MUTATION_ROLES = ["SUPER_ADMIN", "ADMIN"] as const;
const ACADEMIC_VIEW_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "HOD",
  "LECTURER",
  "ACADEMIC_OFFICER",
  "STUDENT",
] as const;

async function readJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AppError("Request body must be valid JSON.", 400);
    }
    throw error;
  }
}

export async function GET(request: Request) {
  try {
    await requireUser(request, ACADEMIC_VIEW_ROLES);
    const url = new URL(request.url);
    const parsed = courseListSchema.safeParse(
      Object.fromEntries(url.searchParams),
    );
    if (!parsed.success) {
      throw new AppError(
        "Course filters are invalid.",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      );
    }
    const result = await courseService.listCourses(parsed.data);
    return NextResponse.json(
      successResponse(result.items, "Courses retrieved", result.meta),
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    assertTrustedMutation(request);
    await requireUser(
      request,
      ACADEMIC_MUTATION_ROLES,
      "You do not have permission to manage academic structure.",
    );
    const parsed = createCourseSchema.safeParse(
      await readJsonBody(request),
    );
    if (!parsed.success) {
      throw new AppError(
        "Course data is invalid.",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      );
    }
    const course = await courseService.createCourse(parsed.data);
    return NextResponse.json(
      successResponse(course, "Course created"),
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
