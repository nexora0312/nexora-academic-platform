import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-response";
import { getRolePermissions } from "@/server/auth/permissions";
import { handleApiError } from "@/server/errors/error-handler";
import { authService } from "@/server/services/auth.service";

export async function GET(request: Request) {
  try {
    const user = await authService.getCurrentUser(request);
    return NextResponse.json(
      successResponse(
        {
          role: user.role,
          permissions: getRolePermissions(user.role),
        },
        "Permissions retrieved",
      ),
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return handleApiError(error);
  }
}
