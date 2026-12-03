import { NextResponse } from "next/server";
import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { cacheGet, cacheSet } from "@/lib/redis";
import { mapArticleToNews } from "@/lib/mappers/article";
import { getPublishedArticles } from "@/lib/services/content";
import { resolveDistrictFilter } from "@/lib/geo";
import { isPrototypeMode } from "@/lib/prototype";
import { KIDS_HIDDEN_CATEGORIES } from "@/lib/experience";

const CACHE_TTL = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const district = searchParams.get("district");
  const category = searchParams.get("category");
  const limit = Math.min(Number(searchParams.get("limit") ?? 20), 50);
  const breaking = searchParams.get("breaking") === "true";
  const featured = searchParams.get("featured") === "true";
  const search = searchParams.get("search") ?? undefined;
  const division = searchParams.get("division");
  const kids = searchParams.get("audience") === "kids";
  const districts = district ? [] : resolveDistrictFilter(division, null);
  const prototype = await isPrototypeMode();

  const cacheKey = `articles:${prototype ? "proto" : "db"}:${district ?? division ?? "all"}:${category ?? "all"}:${limit}:${breaking}:${featured}:${kids}:${search ?? ""}`;

  if (!prototype && !(await isDatabaseReady())) {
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
    districts,
    category: category ?? undefined,
    excludeCategories: kids ? KIDS_HIDDEN_CATEGORIES : undefined,
    breaking: breaking || undefined,
    featured: featured || undefined,
    limit,
    search,
  });

  const data = raw.map((a) => mapArticleToNews(a));
  const payload = { data, meta: { count: data.length, source: prototype ? "prototype" : "db" } };

  await cacheSet(cacheKey, JSON.stringify(payload), CACHE_TTL);
  return NextResponse.json(payload);
}
