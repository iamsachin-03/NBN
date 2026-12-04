import { NextResponse } from "next/server";
import { unsubscribe } from "@/lib/alerts/subscriptions";

/** RFC 8058 one-click unsubscribe: mail clients POST here straight from the List-Unsubscribe header. */
export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  const sub = await unsubscribe(token);
  return sub ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Unknown link" }, { status: 404 });
}
