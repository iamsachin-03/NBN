import { NextResponse } from "next/server";
import { z } from "zod";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

async function editor() {
  if (!(await isDatabaseReady())) return false;
  const session = await auth();
  return isAdmin(session?.user?.role);
}

export async function GET() {
  if (!(await editor())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const profiles = await prisma.correspondentProfile.findMany({
    include: {
      user: {
        select: {
          email: true,
          phone: true,
          role: true,
          _count: { select: { correspondentDrafts: true, articles: { where: { published: true } } } },
        },
      },
    },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ profiles });
}

const update = z.object({ id: z.string(), status: z.enum(["PENDING", "VERIFIED", "SUSPENDED"]) });

export async function PATCH(request: Request) {
  if (!(await editor())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = update.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  const { id, status } = parsed.data;
  const profile = await prisma.correspondentProfile.update({
    where: { id },
    data: { status, verifiedAt: status === "VERIFIED" ? new Date() : null },
  });
  // Verified reporters need the CORRESPONDENT role to reach /correspondent; never downgrade staff.
  if (status === "VERIFIED") {
    await prisma.user.updateMany({ where: { id: profile.userId, role: "READER" }, data: { role: "CORRESPONDENT" } });
  }
  return NextResponse.json({ profile });
}
