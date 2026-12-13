import { readinessResponse } from "../health-response";

export async function GET() {
  return readinessResponse();
}
