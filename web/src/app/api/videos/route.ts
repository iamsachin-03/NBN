import { NextResponse } from "next/server";
import { auth, isAdmin } from "@/auth";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { getPublishedVideos } from "@/lib/services/content";
import { mapVideoToClip } from "@/lib/mappers/video";
import { parseVideoUrl, slugifyVideoTitle } from "@/lib/video-url";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const short = searchParams.get("short");
  const featured = searchParams.get("featured");
  const limit = Number(searchParams.get("limit") ?? "50");

  const data = await getPublishedVideos({
    short: short === "true" ? true : short === "false" ? false : undefined,
    featured: featured === "true" ? true : undefined,
    limit: Math.min(limit, 100),
  });

  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const session = await auth();
  const role = session?.user?.role;
  if (!isAdmin(role) && role !== "EDITOR") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const videoUrl = String(body.videoUrl ?? "").trim();
  const title = String(body.title ?? "").trim();
  if (!videoUrl || !title) {
    return NextResponse.json(
      { error: "title and videoUrl are required" },
      { status: 400 }
    );
  }

  const parsed = parseVideoUrl(videoUrl);
  const slugBase = slugifyVideoTitle(title);
  const slug = `${slugBase}-${Date.now().toString(36)}`;

  const video = await prisma.video.create({
    data: {
      slug,
      title,
      titleHindi: body.titleHindi ?? null,
      description: body.description ?? "",
      descriptionHindi: body.descriptionHindi ?? null,
      district: body.district ?? "Muzaffarpur",
      category: body.category ?? "News",
      provider: parsed.provider,
      videoUrl,
      embedId: parsed.embedId,
      thumbnailUrl: parsed.thumbnailUrl,
      durationSec: body.durationSec ?? null,
      isShort: body.isShort ?? parsed.isShort,
      featured: Boolean(body.featured),
      published: true,
      publishedAt: new Date(),
      sourceName: body.sourceName ?? null,
      correspondentId: session?.user?.id,
    },
  });

  return NextResponse.json({ data: mapVideoToClip(video) }, { status: 201 });
}
