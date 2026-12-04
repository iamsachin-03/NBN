import { NextResponse } from "next/server";
import { hasCronSecret } from "@/lib/security/request";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { runFullPipeline } from "@/lib/agents/pipeline";


export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  const cronOk = hasCronSecret(request);
  if (!cronOk && !isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const log = await prisma.agentRunLog.create({
    data: { agentType: "full_pipeline", status: "RUNNING" },
  });

  try {
    const result = await runFullPipeline();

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
