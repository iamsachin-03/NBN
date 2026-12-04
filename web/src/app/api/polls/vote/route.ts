import { NextResponse } from "next/server";
import { limitByIp } from "@/lib/security/request";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const limited = await limitByIp(request, "poll-vote", 30, 3600);
  if (limited) return limited;

  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { pollId, optionId } = await request.json();
  if (!pollId || !optionId) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const cookieStore = await cookies();
  let voterKey = cookieStore.get("uttarbaat_poll_voter")?.value;
  if (!voterKey) {
    voterKey = `v_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }

  const existing = await prisma.pollVote.findUnique({
    where: { pollId_voterKey: { pollId, voterKey } },
  });
  if (existing) {
    return NextResponse.json({ error: "Already voted" }, { status: 409 });
  }

  const option = await prisma.pollOption.findFirst({
    where: { id: optionId, pollId },
  });
  if (!option) {
    return NextResponse.json({ error: "Invalid option" }, { status: 400 });
  }

  await prisma.$transaction([
    prisma.pollVote.create({ data: { pollId, optionId, voterKey } }),
    prisma.pollOption.update({
      where: { id: optionId },
      data: { votes: { increment: 1 } },
    }),
  ]);

  const poll = await prisma.poll.findUnique({
    where: { id: pollId },
    include: { options: { orderBy: { id: "asc" } } },
  });

  const response = NextResponse.json({
    data: poll?.options.map((o) => ({
      id: o.id,
      label: o.label,
      labelEn: o.labelEn,
      votes: o.votes,
    })),
  });

  response.cookies.set("uttarbaat_poll_voter", voterKey, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });

  return response;
}
