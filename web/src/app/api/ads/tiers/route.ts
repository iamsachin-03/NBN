import { NextResponse } from "next/server";
import { getAdTiers } from "@/lib/services/content";

export async function GET() {
  const { tiers, db } = await getAdTiers();
  return NextResponse.json({ data: tiers, meta: { db } });
}
