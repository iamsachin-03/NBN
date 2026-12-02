import { NextResponse } from "next/server";
import { isDatabaseReady } from "@/lib/db/prisma";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getPublishedArticles } from "@/lib/services/content";

export async function GET(request: Request) {
  if (!(await isDatabaseReady())) {
    return NextResponse.json({ data: [], meta: { db: false } });
  }

  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const category = searchParams.get("category");

  const raw = await getPublishedArticles({
    district: district ?? undefined,
    category: category ?? undefined,
    limit: 50,
  });

  const data = raw.map((a) => mapArticleToNews(a));
  return NextResponse.json({
    data,
    meta: { count: data.length, source: "db" },
  });
}
