import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { isCorrespondentOrStaff } from "@/lib/auth/roles";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { NORTH_BIHAR_DISTRICTS } from "@/lib/agents/north-bihar";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";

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

  return NextResponse.json({ data: drafts });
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
  const { title, titleHindi, body: storyBody, district, category } = body;

  if (!title || !storyBody || storyBody.length < 80) {
    return NextResponse.json(
      { error: "Title and body (min 80 chars) required" },
      { status: 400 }
    );
  }

  if (district && !NORTH_BIHAR_DISTRICTS.includes(district)) {
    return NextResponse.json({ error: "Invalid district" }, { status: 400 });
  }

  const draft = await prisma.correspondentDraft.create({
    data: {
      authorId: session.user.id,
      title: String(title).slice(0, 200),
      titleHindi: titleHindi ? String(titleHindi).slice(0, 200) : undefined,
      body: String(storyBody).slice(0, 12000),
      district: district ? String(district) : undefined,
      category: category ? String(category) : undefined,
      status: "SUBMITTED",
    },
  });

  // Process immediately → Review Agent queues for editor
  await runCorrespondentAgent();
  const { runReviewAgent } = await import("@/lib/agents/review-agent");
  await runReviewAgent();

  const updated = await prisma.correspondentDraft.findUnique({
    where: { id: draft.id },
  });

  return NextResponse.json({ data: updated }, { status: 201 });
}
