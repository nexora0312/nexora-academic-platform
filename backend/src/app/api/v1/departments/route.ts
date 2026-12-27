import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { handleApiError } from "@/server/errors/error-handler";
import {
  assertTrustedMutation,
  requireUser,
} from "@/server/middleware/authorize";
import { departmentService } from "@/server/services/academic.service";
import {
  createDepartmentSchema,
  departmentListSchema,
} from "@/server/validators/academic.schema";
import {
  validateJsonBody,
  validateQuery,
} from "@/server/validators/validation";

const ACADEMIC_MUTATION_ROLES = ["SUPER_ADMIN", "ADMIN"] as const;
const ACADEMIC_VIEW_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "HOD",
  "LECTURER",
  "ACADEMIC_OFFICER",
  "STUDENT",
] as const;

export async function GET(request: Request) {
  try {
    await requireUser(request, ACADEMIC_VIEW_ROLES);
    const input = validateQuery(request, departmentListSchema);
    const result = await departmentService.listDepartments(input);
    return NextResponse.json(
      successResponse(result.items, "Departments retrieved", result.meta),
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
    const input = await validateJsonBody(request, createDepartmentSchema);
    const department =
      await departmentService.createDepartment(input);
    return NextResponse.json(
      successResponse(department, "Department created"),
      { status: 201 },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
