import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { handleApiError } from "@/server/errors/error-handler";
import {
  assertTrustedMutation,
  requireUser,
} from "@/server/middleware/authorize";
import { userService } from "@/server/services/user.service";
import { createUserSchema, userListSchema } from "@/server/validators/user.schema";
import { validateJsonBody, validateQuery } from "@/server/validators/validation";

const USER_MANAGEMENT_ROLES = ["SUPER_ADMIN", "ADMIN"] as const;

export async function GET(request: Request) {
  try {
    await requireUser(request, USER_MANAGEMENT_ROLES);
    const input = validateQuery(request, userListSchema);
    const result = await userService.listUsers(input);
    return NextResponse.json(
      successResponse(result.items, "Users retrieved", result.meta),
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    assertTrustedMutation(request);
    const actor = await requireUser(request, USER_MANAGEMENT_ROLES);
    const input = await validateJsonBody(request, createUserSchema);
    const user = await userService.createUser(input, actor);
    return NextResponse.json(successResponse(user, "User created"), {
      status: 201,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
