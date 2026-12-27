import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { handleApiError } from "@/server/errors/error-handler";
import {
  assertTrustedMutation,
  requireUser,
} from "@/server/middleware/authorize";
import { userService } from "@/server/services/user.service";
import {
  updateUserSchema,
  userIdSchema,
} from "@/server/validators/user.schema";
import {
  validate,
  validateJsonBody,
} from "@/server/validators/validation";
import { z } from "zod";

const USER_MANAGEMENT_ROLES = ["SUPER_ADMIN", "ADMIN"] as const;
type UserRouteContext = { params: Promise<{ id: string }> };

async function readUserId(context: UserRouteContext): Promise<string> {
  const params = validate(z.object({ id: userIdSchema }), await context.params);
  return params.id;
}

export async function GET(request: Request, context: UserRouteContext) {
  try {
    await requireUser(request, USER_MANAGEMENT_ROLES);
    const user = await userService.getUser(await readUserId(context));
    return NextResponse.json(successResponse(user, "User retrieved"));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request, context: UserRouteContext) {
  try {
    assertTrustedMutation(request);
    const actor = await requireUser(request, USER_MANAGEMENT_ROLES);
    const id = await readUserId(context);
    const input = await validateJsonBody(request, updateUserSchema);
    const user = await userService.updateUser(id, input, actor);
    return NextResponse.json(successResponse(user, "User updated"));
  } catch (error) {
    return handleApiError(error);
  }
}
