import { NextResponse } from "next/server";
import { getBreakingHeadlines } from "@/lib/services/content";

export async function GET() {
  const data = await getBreakingHeadlines();
  return NextResponse.json(data);
}
