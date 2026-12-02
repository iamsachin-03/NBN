import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { publishApprovedIngests } from "@/lib/agents/publish-agent";

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const queue = await prisma.scrapedIngest.findMany({
    where: { status: "PENDING_REVIEW" },
    include: {
      source: true,
      review: true,
    },
    orderBy: { scrapedAt: "desc" },
    take: 50,
  });

  return NextResponse.json({ data: queue });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { ingestId, decision } = await request.json();
  if (!ingestId || !["MANUAL_APPROVED", "REJECTED"].includes(decision)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const status = decision === "MANUAL_APPROVED" ? "APPROVED" : "REJECTED";

  await prisma.$transaction([
    prisma.contentReview.update({
      where: { ingestId },
      data: {
        decision,
        reviewerId: session!.user!.id,
        reviewedAt: new Date(),
      },
    }),
    prisma.scrapedIngest.update({
      where: { id: ingestId },
      data: { status },
    }),
  ]);

  let published = 0;
  if (decision === "MANUAL_APPROVED") {
    published = await publishApprovedIngests();
  }

  return NextResponse.json({ ok: true, published });
}
