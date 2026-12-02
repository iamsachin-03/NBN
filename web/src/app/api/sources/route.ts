import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";

export async function GET() {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const sources = await prisma.verifiedSource.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json({ data: sources });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  try {
    const url = new URL(body.baseUrl);
    if (!/^https?:$/.test(url.protocol)) throw new Error("Invalid protocol");
  } catch {
    return NextResponse.json({ error: "A valid http(s) base URL is required" }, { status: 400 });
  }
  const source = await prisma.verifiedSource.create({
    data: {
      name: body.name,
      baseUrl: body.baseUrl,
      type: body.type,
      trustLevel: body.trustLevel ?? "UNVERIFIED",
      licenseRef: body.licenseRef,
      domainAllowlist: body.domainAllowlist ?? [],
      scrapePath: body.scrapePath,
      rssUrl: body.rssUrl,
      targetSection: body.targetSection ?? "NEWS",
      verifiedAt: new Date(),
      verifiedById: session!.user!.id,
    },
  });

  return NextResponse.json({ data: source }, { status: 201 });
}

/** Editors can pause a broken source without deleting its history. */
export async function PATCH(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }
  const session = await auth();
  if (!isAdmin(session?.user?.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: "Source id is required" }, { status: 400 });

  const source = await prisma.verifiedSource.update({
    where: { id: String(body.id) },
    data: {
      ...(typeof body.isActive === "boolean" ? { isActive: body.isActive } : {}),
      ...(typeof body.rssUrl === "string" ? { rssUrl: body.rssUrl || null } : {}),
      ...(typeof body.scrapePath === "string" ? { scrapePath: body.scrapePath || null } : {}),
    },
  });
  return NextResponse.json({ data: source });
}
