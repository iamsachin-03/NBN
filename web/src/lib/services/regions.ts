import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { isPrototypeMode } from "@/lib/prototype";
import { getJobsPageData, getMarketplaceData, getPublishedArticles } from "@/lib/services/content";
import { mapArticleToNews } from "@/lib/mappers/article";
import { districtSampleCorrespondents } from "@/data/district-samples";
import { getDistrictByName } from "@/lib/geo";
import { KIDS_HIDDEN_CATEGORIES, type Audience } from "@/lib/experience";
import type { CorrespondentCard } from "@/lib/types";

function excludeFor(audience: Audience) {
  return audience === "kids" ? KIDS_HIDDEN_CATEGORIES : undefined;
}

export async function getDistrictStoryCounts(audience: Audience): Promise<Record<string, number>> {
  if (await isPrototypeMode()) {
    const rows = await getPublishedArticles({ limit: 500, excludeCategories: excludeFor(audience) });
    return rows.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.district]: (acc[r.district] ?? 0) + 1 }), {});
  }
  if (!(await isDatabaseReady())) return {};
  const now = new Date();
  const groups = await prisma.article.groupBy({
    by: ["district"],
    where: {
      published: true,
      OR: [{ expiresAt: null }, { expiresAt: { gt: now } }, { pinnedUntil: { gt: now } }],
      ...(audience === "kids" ? { category: { notIn: KIDS_HIDDEN_CATEGORIES } } : {}),
    },
    _count: { _all: true },
  });
  return Object.fromEntries(groups.map((g) => [g.district, g._count._all]));
}

export async function getAreaContent(districts: string[], audience: Audience) {
  const [articles, jobs, market, correspondents] = await Promise.all([
    getPublishedArticles({ districts, limit: 30, excludeCategories: excludeFor(audience) }),
    getJobsPageData(districts),
    getMarketplaceData(districts),
    getCorrespondents(districts),
  ]);
  return {
    articles: articles.map((a) => mapArticleToNews(a)),
    jobs: [...(jobs.featured ? [jobs.featured] : []), ...jobs.jobs].slice(0, 8),
    listings: market.listings.slice(0, 8),
    correspondents,
  };
}

function sampleCards(): CorrespondentCard[] {
  return districtSampleCorrespondents.map((c) => ({
    ...c,
    division: getDistrictByName(c.district)?.division ?? "",
    storyCount: 0,
  }));
}

export async function getCorrespondents(districts?: string[]): Promise<CorrespondentCard[]> {
  const filter = (c: CorrespondentCard) => !districts?.length || districts.includes(c.district);
  if (await isPrototypeMode()) return sampleCards().filter(filter);
  if (!(await isDatabaseReady())) return [];

  const profiles = await prisma.correspondentProfile.findMany({
    where: {
      status: { not: "SUSPENDED" },
      ...(districts?.length ? { district: { in: districts } } : {}),
    },
    include: { user: { select: { _count: { select: { articles: { where: { published: true } } } } } } },
    orderBy: [{ status: "desc" }, { displayName: "asc" }],
  });
  return profiles.map((p) => ({
    slug: p.slug,
    displayName: p.displayName,
    displayNameHi: p.displayNameHi ?? p.displayName,
    district: p.district,
    division: p.division,
    bio: p.bio,
    bioHi: p.bioHi ?? p.bio,
    languages: p.languages,
    beats: p.beats,
    verified: p.status === "VERIFIED",
    storyCount: p.user._count.articles,
  }));
}

export async function getCorrespondentBySlug(slug: string) {
  if (await isPrototypeMode()) {
    const card = sampleCards().find((c) => c.slug === slug);
    if (!card) return null;
    const articles = await getPublishedArticles({ district: card.district, limit: 6 });
    return { card, articles: articles.map((a) => mapArticleToNews(a)) };
  }
  if (!(await isDatabaseReady())) return null;

  const profile = await prisma.correspondentProfile.findUnique({ where: { slug } });
  if (!profile || profile.status === "SUSPENDED") return null;
  const [card] = (await getCorrespondents([profile.district])).filter((c) => c.slug === slug);
  const articles = await prisma.article.findMany({
    where: { correspondentId: profile.userId, published: true },
    orderBy: { publishedAt: "desc" },
    take: 20,
    include: { source: { select: { name: true, baseUrl: true } }, ingests: { select: { rawUrl: true }, take: 1 } },
  });
  return { card, articles: articles.map((a) => mapArticleToNews(a)) };
}

export async function getMyDistrictStrip(district: string | null, audience: Audience) {
  if (!district || !getDistrictByName(district)) return null;
  const [articles, jobs] = await Promise.all([
    getPublishedArticles({ districts: [district], limit: 3, excludeCategories: excludeFor(audience) }),
    getJobsPageData([district]),
  ]);
  return {
    district,
    stories: articles.map((a) => mapArticleToNews(a)),
    jobCount: jobs.jobs.length + (jobs.featured ? 1 : 0),
  };
}
