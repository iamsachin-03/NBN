import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { isCorrespondentOrStaff } from "@/lib/auth/roles";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { NORTH_BIHAR_DISTRICTS } from "@/lib/agents/north-bihar";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";
import { runReviewAgent } from "@/lib/agents/review-agent";
import { REPORT_LANGUAGES } from "@/lib/correspondents";


export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!session?.user?.id || !isCorrespondentOrStaff(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const drafts = await prisma.correspondentDraft.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });
  const ingestIds = drafts.map((d) => d.ingestId).filter((id): id is string => Boolean(id));
  const ingests = await prisma.scrapedIngest.findMany({
    where: { id: { in: ingestIds } },
    select: { id: true, article: { select: { slug: true } }, review: { select: { decision: true, agentScore: true } } },
  });
  const byIngest = new Map(ingests.map((i) => [i.id, i]));

  return NextResponse.json({
    data: drafts.map((d) => {
      const ingest = d.ingestId ? byIngest.get(d.ingestId) : undefined;
      return {
        ...d,
        articleSlug: ingest?.article?.slug ?? null,
        reviewDecision: ingest?.review?.decision ?? null,
        agentScore: ingest?.review?.agentScore ?? null,
      };
    }),
  });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!session?.user?.id || !isCorrespondentOrStaff(session.user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const { title, titleHindi, body: storyBody, district, category, language, imageUrl } = body;

  if (!title || !storyBody || storyBody.length < 80) {
    return NextResponse.json(
      { error: "Title and body (min 80 chars) required" },
      { status: 400 }
    );
  }

  if (district && !NORTH_BIHAR_DISTRICTS.includes(district)) {
    return NextResponse.json({ error: "Invalid district" }, { status: 400 });
  }
  if (language && !REPORT_LANGUAGES.includes(language)) {
    return NextResponse.json({ error: "Invalid language" }, { status: 400 });
  }
  if (imageUrl && !/^https:\/\/\S+$/.test(String(imageUrl))) {
    return NextResponse.json({ error: "Photo link must be an https URL" }, { status: 400 });
  }
  const profile = await prisma.correspondentProfile.findUnique({
    where: { userId: session.user.id },
    select: { district: true },
  });

  const draft = await prisma.correspondentDraft.create({
    data: {
      authorId: session.user.id,
      title: String(title).slice(0, 200),
      titleHindi: titleHindi ? String(titleHindi).slice(0, 200) : undefined,
      body: String(storyBody).slice(0, 12000),
      district: district ? String(district) : profile?.district,
      category: category ? String(category) : undefined,
      language: language ? String(language) : undefined,
      imageUrl: imageUrl ? String(imageUrl).slice(0, 500) : undefined,
      status: "SUBMITTED",
    },
  });

  // Process immediately → Review Agent queues for editor
  await runCorrespondentAgent();
  await runReviewAgent();

  const updated = await prisma.correspondentDraft.findUnique({
    where: { id: draft.id },
  });

  return NextResponse.json({ data: updated }, { status: 201 });
}
