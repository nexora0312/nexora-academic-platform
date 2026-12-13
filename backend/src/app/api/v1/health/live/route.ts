import { liveResponse } from "../health-response";

export async function GET() {
  return liveResponse();
}
