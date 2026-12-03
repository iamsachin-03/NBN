import { NextResponse } from "next/server";
import { isDatabaseReady } from "@/lib/db/prisma";
import { authorizeAgentRequest } from "@/lib/automation/auth";
import { tickSchedules } from "@/lib/automation/scheduler";

export const maxDuration = 300;

/** Single cron entry point: runs every schedule that is due. */
export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
  if (!(await authorizeAgentRequest(request))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, ...(await tickSchedules()) });
}
