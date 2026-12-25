import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { AppError } from "@/server/errors/app-error";
import { handleApiError } from "@/server/errors/error-handler";
import {
  assertTrustedMutation,
  requireUser,
} from "@/server/middleware/authorize";
import { departmentService } from "@/server/services/academic.service";
import {
  departmentIdSchema,
  departmentStatusSchema,
} from "@/server/validators/academic.schema";

type DepartmentStatusRouteContext = {
  params: Promise<{ id: string }>;
};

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
  context: DepartmentStatusRouteContext,
) {
  try {
    assertTrustedMutation(request);
    await requireUser(
      request,
      ["SUPER_ADMIN", "ADMIN"],
      "You do not have permission to manage academic structure.",
    );
    const { id } = await context.params;
    const idParsed = departmentIdSchema.safeParse(id);
    if (!idParsed.success) {
      throw new AppError("Department ID must be a valid UUID.", 400);
    }
    const parsed = departmentStatusSchema.safeParse(
      await readJsonBody(request),
    );
    if (!parsed.success) {
      throw new AppError(
        "Department status is invalid.",
        400,
        parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      );
    }
    const department = await departmentService.updateDepartmentStatus(
      idParsed.data,
      parsed.data,
    );
    return NextResponse.json(
      successResponse(department, "Department status updated"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}
