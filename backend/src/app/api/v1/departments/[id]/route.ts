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
  updateDepartmentSchema,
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
type DepartmentRouteContext = { params: Promise<{ id: string }> };

async function readDepartmentId(
  context: DepartmentRouteContext,
): Promise<string> {
  const params = validate(z.object({ id: departmentIdSchema }), await context.params);
  return params.id;
}

export async function GET(
  request: Request,
  context: DepartmentRouteContext,
) {
  try {
    await requireUser(request, ACADEMIC_VIEW_ROLES);
    const department = await departmentService.getDepartment(
      await readDepartmentId(context),
    );
    return NextResponse.json(
      successResponse(department, "Department retrieved"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  request: Request,
  context: DepartmentRouteContext,
) {
  try {
    assertTrustedMutation(request);
    await requireUser(
      request,
      ACADEMIC_MUTATION_ROLES,
      "You do not have permission to manage academic structure.",
    );
    const id = await readDepartmentId(context);
    const input = await validateJsonBody(request, updateDepartmentSchema);
    const department =
      await departmentService.updateDepartment(id, input);
    return NextResponse.json(
      successResponse(department, "Department updated"),
    );
  } catch (error) {
    return handleApiError(error);
  }
}
