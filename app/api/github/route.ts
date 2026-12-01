import { type NextRequest, NextResponse } from "next/server";
import { getGitHubSummary } from "@/lib/portfolio-data";

export async function GET(request: NextRequest) {
  const username =
    request.nextUrl.searchParams.get("username") || "mohinranait";
  const data = await getGitHubSummary(username);
  return NextResponse.json({ success: true, data });
}
