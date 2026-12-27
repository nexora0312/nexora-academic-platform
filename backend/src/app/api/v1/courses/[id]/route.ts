import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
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
import {
  validate,
  validateJsonBody,
} from "@/server/validators/validation";
import { z } from "zod";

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

async function readCourseId(context: CourseRouteContext): Promise<string> {
  const params = validate(z.object({ id: courseIdSchema }), await context.params);
  return params.id;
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
    const input = await validateJsonBody(request, updateCourseSchema);
    const course = await courseService.updateCourse(id, input);
    return NextResponse.json(successResponse(course, "Course updated"));
  } catch (error) {
    return handleApiError(error);
  }
}
