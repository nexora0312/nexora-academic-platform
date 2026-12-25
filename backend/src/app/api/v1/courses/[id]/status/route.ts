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
  courseStatusSchema,
} from "@/server/validators/academic.schema";

type CourseStatusRouteContext = { params: Promise<{ id: string }> };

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
    const { id } = await context.params;
    const idParsed = courseIdSchema.safeParse(id);
    if (!idParsed.success) {
      throw new AppError("Course ID must be a valid UUID.", 400);
    }
    const parsed = courseStatusSchema.safeParse(await readJsonBody(request));
    if (!parsed.success) {
      throw new AppError(
        "Course status is invalid.",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      );
    }
    const course = await courseService.updateCourseStatus(
      idParsed.data,
      parsed.data,
    );
    return NextResponse.json(
      successResponse(course, "Course status updated"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}
