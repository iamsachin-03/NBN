import { NextResponse } from "next/server";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { cacheGet, cacheSet } from "@/lib/redis";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getPublishedArticles } from "@/lib/services/content";

const CACHE_TTL = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const category = searchParams.get("category");
  const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);
  const breaking = searchParams.get("breaking") === "true";
  const featured = searchParams.get("featured") === "true";
  const search = searchParams.get("search") ?? undefined;

  const cacheKey = `articles:${district ?? "all"}:${category ?? "all"}:${limit}:${breaking}:${featured}:${search ?? ""}`;

  if (!(await isDatabaseReady())) {
    return NextResponse.json({
      data: [],
      meta: { source: "empty", db: false },
    });
  }

  const cached = await cacheGet(cacheKey);
  if (cached) {
    return NextResponse.json(JSON.parse(cached));
  }

  const raw = await getPublishedArticles({
    district: district ?? undefined,
    category: category ?? undefined,
    breaking: breaking || undefined,
    featured: featured || undefined,
    limit,
    search,
  });

  const data = raw.map((a) => mapArticleToNews(a));
  const payload = { data, meta: { count: data.length, source: "db" } };

  await cacheSet(cacheKey, JSON.stringify(payload), CACHE_TTL);
  return NextResponse.json(payload);
}
