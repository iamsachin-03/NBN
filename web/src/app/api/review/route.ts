import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { publishApprovedIngests } from "@/lib/agents/publish-agent";
import { CORRESPONDENT_SOURCE_NAME } from "@/lib/agents/north-bihar";
import { NORTH_BIHAR_DISTRICT_NAMES, resolveDistrictFilter } from "@/lib/geo";

export async function GET(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("kind");
  const unclassified = searchParams.get("district") === "unclassified";
  const districts = unclassified ? [] : resolveDistrictFilter(searchParams.get("division"), searchParams.get("district"));

  const queue = await prisma.scrapedIngest.findMany({
    where: {
      status: "PENDING_REVIEW",
      ...(unclassified
        ? { OR: [{ district: null }, { district: { notIn: NORTH_BIHAR_DISTRICT_NAMES } }] }
        : districts.length
          ? { district: { in: districts } }
          : {}),
      ...(kind === "correspondent"
        ? { source: { name: CORRESPONDENT_SOURCE_NAME } }
        : kind === "agent"
          ? { source: { name: { not: CORRESPONDENT_SOURCE_NAME } } }
          : {}),
    },
    include: {
      source: true,
      review: { include: { rule: { select: { name: true } } } },
    },
    orderBy: { scrapedAt: "asc" },
    take: 50,
  });

  const drafts = await prisma.correspondentDraft.findMany({
    where: { ingestId: { in: queue.map((q) => q.id) } },
    select: {
      ingestId: true,
      language: true,
      imageUrl: true,
      author: { select: { name: true, email: true, correspondentProfile: { select: { slug: true, displayName: true, district: true, status: true } } } },
    },
  });
  const draftByIngest = new Map(drafts.map((d) => [d.ingestId, d]));

  return NextResponse.json({
    data: queue.map((q) => ({ ...q, correspondent: draftByIngest.get(q.id) ?? null })),
  });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { ingestId, decision, district } = await request.json();
  if (!ingestId || !["MANUAL_APPROVED", "REJECTED"].includes(decision)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  if (district && !NORTH_BIHAR_DISTRICT_NAMES.includes(district)) {
    return NextResponse.json({ error: "Invalid district" }, { status: 400 });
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
      data: { status, ...(district ? { district } : {}) },
    }),
    ...(district
      ? [prisma.correspondentDraft.updateMany({ where: { ingestId }, data: { district } })]
      : []),
  ]);

  let published = 0;
  if (decision === "MANUAL_APPROVED") {
    published = await publishApprovedIngests();
  }

  return NextResponse.json({ ok: true, published });
}
