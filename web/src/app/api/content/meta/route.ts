import { NextResponse } from "next/server";
import { getContentFeedMeta } from "@/lib/services/content-meta";

export async function GET() {
  const meta = await getContentFeedMeta();
  return NextResponse.json(meta);
}
