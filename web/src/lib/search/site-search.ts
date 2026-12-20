import type { Prisma } from "@prisma/client";
import { ART_FORMS, CULTURE_ZONES } from "@/data/culture-atlas";
import { isDatabaseReady, prisma } from "@/lib/db/prisma";
import { translateCategory } from "@/i18n";
import { DISTRICT_INFO, districtHref, districtLabel } from "@/lib/geo";
import { GOVERNMENT_SERVICE_CATEGORIES } from "@/lib/government-services";
import { articleSearchWhere, everyTokenIn, isSearchable, matchesAllTokens, searchTokens } from "@/lib/search/query";
import { isUsefulExcerpt } from "@/lib/i18n-content";
import { SEARCH_GROUPS, type Bilingual, type SearchGroup, type SearchHit, type SearchResults } from "@/lib/search/types";

const NEWS_LIMIT = 30;
const OTHER_LIMIT = 8;

function placeMeta(district: string, label: string, hiLabel = label): Bilingual {
  return { en: `${district} · ${label}`, hi: `${districtLabel(district, true)} · ${hiLabel}` };
}

function emptyGroups(): Record<SearchGroup, SearchHit[]> {
  return { districts: [], news: [], services: [], culture: [], jobs: [], videos: [] };
}

function staticHits(tokens: string[]) {
  const districts: SearchHit[] = DISTRICT_INFO.filter((d) =>
    matchesAllTokens(tokens, [d.name, d.nameHi, d.hq, d.known, d.knownHi, ...d.aliases]),
  ).map((d) => ({
    id: `district-${d.slug}`,
    title: { en: d.name, hi: d.nameHi },
    snippet: { en: d.known, hi: d.knownHi },
    href: districtHref(d),
    meta: d.hq !== d.name ? { en: d.hq } : undefined,
  }));

  const services: SearchHit[] = GOVERNMENT_SERVICE_CATEGORIES.flatMap((c) =>
    c.links
      .filter((l) => matchesAllTokens(tokens, [l.name, l.nameHindi, l.description, l.descriptionHindi, c.title, c.titleHindi]))
      .map((l) => ({
        id: `service-${l.id}`,
        title: { en: l.name, hi: l.nameHindi },
        snippet: { en: l.description, hi: l.descriptionHindi },
        href: l.url,
        external: true,
        meta: { en: `${c.emoji} ${c.title}`, hi: `${c.emoji} ${c.titleHindi}` },
      })),
  );

  const culture: SearchHit[] = [
    ...CULTURE_ZONES.filter((z) => matchesAllTokens(tokens, [z.name.en, z.name.hi, z.tagline.en, z.tagline.hi, ...z.districts])).map(
      (z) => ({ id: `zone-${z.id}`, title: z.name, snippet: z.tagline, href: `/culture/${z.id}` }),
    ),
    ...ART_FORMS.filter((a) => matchesAllTokens(tokens, [a.name.en, a.name.hi, a.summary.en, a.summary.hi])).map((a) => ({
      id: `art-${a.id}`,
      title: a.name,
      snippet: a.summary,
      href: `/culture/art/${a.id}`,
    })),
  ];

  return { districts, services: services.slice(0, OTHER_LIMIT), culture: culture.slice(0, OTHER_LIMIT) };
}

async function databaseHits(tokens: string[], hiddenCategories: string[]) {
  if (!(await isDatabaseReady())) return { news: [], jobs: [], videos: [], moreNews: false };
  const categoryFilter = hiddenCategories.length ? { category: { notIn: hiddenCategories } } : {};
  const contains = (t: string) => ({ contains: t, mode: "insensitive" as const });

  const [articles, jobs, videos] = await Promise.all([
    prisma.article.findMany({
      where: { published: true, ...categoryFilter, ...articleSearchWhere(tokens) },
      orderBy: { publishedAt: "desc" },
      take: NEWS_LIMIT + 1,
      select: { slug: true, title: true, titleHindi: true, excerpt: true, excerptHindi: true, district: true, category: true, publishedAt: true },
    }),
    prisma.job.findMany({
      where: {
        published: true,
        ...everyTokenIn<Prisma.JobWhereInput>(tokens, (t) => [{ title: contains(t) }, { employer: contains(t) }, { district: contains(t) }]),
      },
      orderBy: { createdAt: "desc" },
      take: OTHER_LIMIT,
    }),
    prisma.video.findMany({
      where: {
        published: true,
        ...categoryFilter,
        ...everyTokenIn<Prisma.VideoWhereInput>(tokens, (t) => [
          { title: contains(t) },
          { titleHindi: contains(t) },
          { description: contains(t) },
          { district: contains(t) },
        ]),
      },
      orderBy: { publishedAt: "desc" },
      take: OTHER_LIMIT,
    }),
  ]);

  return {
    moreNews: articles.length > NEWS_LIMIT,
    news: articles.slice(0, NEWS_LIMIT).map((a) => ({
      id: `news-${a.slug}`,
      title: { en: a.title, hi: a.titleHindi ?? undefined },
      snippet: {
        en: isUsefulExcerpt(a.excerpt, a.title) ? a.excerpt : "",
        hi: a.titleHindi && isUsefulExcerpt(a.excerptHindi, a.titleHindi) ? (a.excerptHindi ?? undefined) : undefined,
      },
      href: `/news/${a.slug}`,
      meta: placeMeta(a.district, a.category, translateCategory("hi", a.category)),
      date: a.publishedAt?.toISOString(),
    })),
    jobs: jobs.map((j) => ({
      id: `job-${j.id}`,
      title: { en: j.title },
      snippet: { en: [j.employer, j.salary].filter(Boolean).join(" · ") },
      href: "/jobs",
      meta: placeMeta(j.district, j.type),
      date: j.createdAt.toISOString(),
    })),
    videos: videos.map((v) => ({
      id: `video-${v.slug}`,
      title: { en: v.title, hi: v.titleHindi ?? undefined },
      snippet: { en: v.description, hi: v.descriptionHindi ?? undefined },
      href: `/videos/${v.slug}`,
      meta: placeMeta(v.district, v.category, translateCategory("hi", v.category)),
      date: v.publishedAt.toISOString(),
    })),
  };
}

export async function searchSite(raw: string, opts: { hiddenCategories?: string[] } = {}): Promise<SearchResults> {
  const query = raw.trim();
  if (!isSearchable(query)) return { query, groups: emptyGroups(), total: 0, moreNews: false };
  const tokens = searchTokens(query);
  const fromCatalogue = staticHits(tokens);
  const fromDb = await databaseHits(tokens, opts.hiddenCategories ?? []);
  const groups: Record<SearchGroup, SearchHit[]> = {
    districts: fromCatalogue.districts,
    news: fromDb.news,
    services: fromCatalogue.services,
    culture: fromCatalogue.culture,
    jobs: fromDb.jobs,
    videos: fromDb.videos,
  };
  const total = SEARCH_GROUPS.reduce((n, g) => n + groups[g].length, 0);
  return { query, groups, total, moreNews: fromDb.moreNews };
}
