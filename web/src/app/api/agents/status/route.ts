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

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const logs = await prisma.agentRunLog.findMany({
    orderBy: { startedAt: "desc" },
    take: 30,
  });

  const pendingReview = await prisma.scrapedIngest.count({
    where: { status: "PENDING_REVIEW" },
  });
  const raw = await prisma.scrapedIngest.count({ where: { status: "RAW" } });
  const drafts = await prisma.correspondentDraft.count({
    where: { status: "SUBMITTED" },
  });

  return NextResponse.json({
    stats: { pendingReview, raw, draftsSubmitted: drafts },
    logs,
  });
}
