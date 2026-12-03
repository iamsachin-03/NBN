import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { isCorrespondentOrStaff } from "@/lib/auth/roles";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { slugify } from "@/lib/agents/source-review-agent";
import { getDistrictByName, NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";

const profileInput = z.object({
  displayName: z.string().min(2).max(80),
  displayNameHi: z.string().max(80).optional().nullable(),
  district: z.enum(NORTH_BIHAR_DISTRICT_NAMES as [string, ...string[]]),
  bio: z.string().max(600).default(""),
  bioHi: z.string().max(600).optional().nullable(),
  languages: z.array(z.string().max(30)).max(6).default([]),
  beats: z.array(z.string().max(30)).max(8).default([]),
});

async function currentUser() {
  if (!(await isDatabaseReady())) return { error: NextResponse.json({ error: "Database unavailable" }, { status: 503 }) };
  const session = await auth();
  if (!session?.user?.id || !isCorrespondentOrStaff(session.user.role)) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { userId: session.user.id };
}

export async function GET() {
  const { userId, error } = await currentUser();
  if (error) return error;
  const profile = await prisma.correspondentProfile.findUnique({ where: { userId } });
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const { userId, error } = await currentUser();
  if (error) return error;
  const parsed = profileInput.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the profile fields" }, { status: 400 });

  const data = parsed.data;
  const division = getDistrictByName(data.district)!.division;
  const existing = await prisma.correspondentProfile.findUnique({ where: { userId } });
  const movedDistrict = existing && existing.district !== data.district;

  const profile = existing
    ? await prisma.correspondentProfile.update({
        where: { userId },
        // A district change needs re-verification by an editor.
        data: { ...data, division, ...(movedDistrict ? { status: "PENDING", verifiedAt: null } : {}) },
      })
    : await prisma.correspondentProfile.create({
        data: { ...data, division, userId, slug: `${slugify(data.displayName)}-${slugify(data.district)}-${userId.slice(-4)}` },
      });
  return NextResponse.json({ profile });
}
