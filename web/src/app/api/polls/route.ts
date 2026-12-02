import { NextResponse } from "next/server";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ data: null, meta: { db: false } });
  }

  const poll = await prisma.poll.findFirst({
    where: { active: true },
    include: { options: { orderBy: { id: "asc" } } },
  });

  if (!poll) {
    return NextResponse.json({ data: null, meta: { db: true } });
  }

  return NextResponse.json({
    data: {
      id: poll.id,
      question: poll.question,
      questionEn: poll.questionEn,
      options: poll.options.map((o) => ({
        id: o.id,
        label: o.label,
        labelEn: o.labelEn,
        votes: o.votes,
      })),
    },
    meta: { db: true },
  });
}
