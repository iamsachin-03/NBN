import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

function authorizeAgent(
  request: Request,
  role: string | undefined
): boolean {
  const secret = process.env.AGENT_CRON_SECRET;
  if (secret && request.headers.get("x-cron-secret") === secret) return true;
  return isAdmin(role);
}

async function withAgentLog(
  agentType: string,
  fn: () => Promise<Record<string, unknown>>
) {
  const log = await prisma.agentRunLog.create({
    data: { agentType, status: "RUNNING" },
  });
  try {
    const result = await fn();
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: {
        status: "SUCCESS",
        summary: JSON.stringify(result),
        endedAt: new Date(),
      },
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Agent failed";
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: { status: "FAILED", error: message, endedAt: new Date() },
    });
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!authorizeAgent(request, session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { runCorrespondentAgent } = await import(
    "@/lib/agents/correspondent-agent"
  );
  return withAgentLog("correspondent_agent", async () =>
    runCorrespondentAgent()
  );
}
