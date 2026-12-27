import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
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
import {
  validate,
  validateJsonBody,
} from "@/server/validators/validation";
import { z } from "zod";

type DepartmentStatusRouteContext = {
  params: Promise<{ id: string }>;
};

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
    const params = validate(
      z.object({ id: departmentIdSchema }),
      await context.params,
    );
    const input = await validateJsonBody(request, departmentStatusSchema);
    const department = await departmentService.updateDepartmentStatus(
      params.id,
      input,
    );
    return NextResponse.json(
      successResponse(department, "Department status updated"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}
