import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { publishApprovedIngests } from "@/lib/agents/publish-agent";
import { CORRESPONDENT_SOURCE_NAME } from "@/lib/agents/north-bihar";
import { NORTH_BIHAR_DISTRICT_NAMES, resolveDistrictFilter } from "@/lib/geo";
import { buildBrief } from "@/lib/newsroom/brief";
import {
  REJECT_REASONS,
  claimReview,
  deskSummary,
  isClaimedByOther,
  isRejectReason,
  parseFactors,
  releaseReview,
} from "@/lib/newsroom/desk";

const PAGE_SIZE = 50;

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
  const view = searchParams.get("view") === "held" ? "HELD" : "PENDING_REVIEW";
  const unclassified = searchParams.get("district") === "unclassified";
  const districts = unclassified ? [] : resolveDistrictFilter(searchParams.get("division"), searchParams.get("district"));

  const queue = await prisma.scrapedIngest.findMany({
    where: {
      status: view,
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
      review: { include: { rule: { select: { name: true } }, claimedBy: { select: { id: true, name: true, email: true } } } },
    },
    orderBy: view === "HELD" ? [{ scrapedAt: "desc" }] : [{ review: { priority: "desc" } }, { scrapedAt: "asc" }],
    take: PAGE_SIZE,
  });

  const ids = queue.map((q) => q.id);
  const [drafts, members] = await Promise.all([
    prisma.correspondentDraft.findMany({
      where: { ingestId: { in: ids } },
      select: {
        ingestId: true,
        language: true,
        imageUrl: true,
        author: { select: { name: true, email: true, correspondentProfile: { select: { slug: true, displayName: true, district: true, status: true } } } },
      },
    }),
    prisma.scrapedIngest.findMany({
      where: { clusterLeadId: { in: ids } },
      select: { clusterLeadId: true, publisher: true, rawUrl: true, source: { select: { name: true } } },
    }),
  ]);
  const draftByIngest = new Map(drafts.map((d) => [d.ingestId, d]));
  const membersByLead = new Map<string, { outlet: string; url: string }[]>();
  for (const m of members) {
    const list = membersByLead.get(m.clusterLeadId!) ?? [];
    list.push({ outlet: m.publisher ?? m.source.name, url: m.rawUrl });
    membersByLead.set(m.clusterLeadId!, list);
  }

  const now = new Date();
  return NextResponse.json({
    summary: await deskSummary(now),
    rejectReasons: REJECT_REASONS,
    me: session!.user!.id,
    data: queue.map((q) => ({
      ...q,
      brief: q.hasFullText ? buildBrief(q.rawTitle, q.rawBody) : "",
      factors: parseFactors(q.review?.factors),
      lockedBy: q.review && isClaimedByOther(q.review, session!.user!.id, now) ? (q.review.claimedBy?.name ?? q.review.claimedBy?.email ?? "another editor") : null,
      alsoReportedBy: membersByLead.get(q.id) ?? [],
      correspondent: draftByIngest.get(q.id) ?? null,
    })),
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
  const userId = session!.user!.id;

  const { ingestId, action, decision, district, rejectReason } = await request.json();
  if (!ingestId) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (action === "claim") {
    const ok = await claimReview(ingestId, userId);
    return NextResponse.json({ ok }, { status: ok ? 200 : 409 });
  }
  if (action === "release") {
    await releaseReview(ingestId, userId);
    return NextResponse.json({ ok: true });
  }

  if (!["MANUAL_APPROVED", "REJECTED"].includes(decision)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
  if (decision === "REJECTED" && !isRejectReason(rejectReason)) {
    return NextResponse.json({ error: "Pick a reject reason" }, { status: 400 });
  }
  if (district && !NORTH_BIHAR_DISTRICT_NAMES.includes(district)) {
    return NextResponse.json({ error: "Invalid district" }, { status: 400 });
  }

  const ingest = await prisma.scrapedIngest.findUnique({ where: { id: ingestId }, include: { review: true } });
  if (!ingest?.review) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const decidable = ingest.status === "PENDING_REVIEW" || (ingest.status === "HELD" && decision === "REJECTED");
  if (!decidable) {
    return NextResponse.json({ error: "Already decided" }, { status: 409 });
  }
  if (isClaimedByOther(ingest.review, userId)) {
    return NextResponse.json({ error: "Another editor is reviewing this story" }, { status: 409 });
  }

  const status = decision === "MANUAL_APPROVED" ? "APPROVED" : "REJECTED";

  await prisma.$transaction([
    prisma.contentReview.update({
      where: { ingestId },
      data: {
        decision,
        reviewerId: userId,
        reviewedAt: new Date(),
        rejectReason: decision === "REJECTED" ? REJECT_REASONS[rejectReason as keyof typeof REJECT_REASONS] : null,
        claimedById: null,
        claimedAt: null,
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
