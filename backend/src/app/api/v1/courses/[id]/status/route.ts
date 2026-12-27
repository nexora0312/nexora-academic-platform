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
  courseStatusSchema,
} from "@/server/validators/academic.schema";
import {
  validate,
  validateJsonBody,
} from "@/server/validators/validation";
import { z } from "zod";

type CourseStatusRouteContext = { params: Promise<{ id: string }> };

export async function PATCH(
  request: Request,
  context: CourseStatusRouteContext,
) {
  try {
    assertTrustedMutation(request);
    await requireUser(
      request,
      ["SUPER_ADMIN", "ADMIN"],
      "You do not have permission to manage academic structure.",
    );
    const params = validate(
      z.object({ id: courseIdSchema }),
      await context.params,
    );
    const input = await validateJsonBody(request, courseStatusSchema);
    const course = await courseService.updateCourseStatus(
      params.id,
      input,
    );
    return NextResponse.json(
      successResponse(course, "Course status updated"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}
