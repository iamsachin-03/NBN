import { NextResponse } from "next/server";
import { hasCronSecret } from "@/lib/security/request";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

function authorizeAgent(
  request: Request,
  role: string | undefined
): boolean {
  if (hasCronSecret(request)) return true;
  return isAdmin(role);
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!authorizeAgent(request, session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const log = await prisma.agentRunLog.create({
    data: { agentType: "publish_agent", status: "RUNNING" },
  });

  try {
    const { publishApprovedIngests } = await import(
      "@/lib/agents/publish-agent"
    );
    const published = await publishApprovedIngests();
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: {
        status: "SUCCESS",
        summary: JSON.stringify({ published }),
        endedAt: new Date(),
      },
    });
    return NextResponse.json({ ok: true, published });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Publish failed";
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: { status: "FAILED", error: message, endedAt: new Date() },
    });
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
