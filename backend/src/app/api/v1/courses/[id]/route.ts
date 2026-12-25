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
  courseIdSchema,
  updateCourseSchema,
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
type CourseRouteContext = { params: Promise<{ id: string }> };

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

async function readCourseId(context: CourseRouteContext): Promise<string> {
  const { id } = await context.params;
  const parsed = courseIdSchema.safeParse(id);
  if (!parsed.success) {
    throw new AppError("Course ID must be a valid UUID.", 400);
  }
  return parsed.data;
}

export async function GET(request: Request, context: CourseRouteContext) {
  try {
    await requireUser(request, ACADEMIC_VIEW_ROLES);
    const course = await courseService.getCourse(
      await readCourseId(context),
    );
    return NextResponse.json(successResponse(course, "Course retrieved"));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: Request,
  context: CourseRouteContext,
) {
  try {
    assertTrustedMutation(request);
    await requireUser(
      request,
      ACADEMIC_MUTATION_ROLES,
      "You do not have permission to manage academic structure.",
    );
    const id = await readCourseId(context);
    const parsed = updateCourseSchema.safeParse(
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
    const course = await courseService.updateCourse(id, parsed.data);
    return NextResponse.json(successResponse(course, "Course updated"));
  } catch (error) {
    return handleApiError(error);
  }
}
