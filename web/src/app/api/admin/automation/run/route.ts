import { NextResponse } from "next/server";
import { z } from "zod";
import { authorizeAgentRequest } from "@/lib/automation/auth";
import { isPipelineId, runLogged } from "@/lib/automation/scheduler";

export const maxDuration = 300;

const body = z.object({ pipeline: z.string() });

export async function POST(request: Request) {
  const trigger = await authorizeAgentRequest(request);
  if (!trigger) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success || !isPipelineId(parsed.data.pipeline)) {
    return NextResponse.json({ error: "Unknown pipeline" }, { status: 400 });
  }
  const outcome = await runLogged(parsed.data.pipeline, trigger);
  return NextResponse.json(outcome, { status: outcome.ok ? 200 : 500 });
}
