import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { isPrototypeMode } from "@/lib/prototype";
import { articleSearchWhere, isSearchable, matchesAllTokens, searchTokens } from "@/lib/search/query";
import {
  getPrototypeAdTiers,
  getPrototypeArticleBySlug,
  getPrototypeArticleRows,
  getPrototypeBreaking,
  getPrototypeCultureData,
  getPrototypeHistoryData,
  getPrototypeHomeData,
  getPrototypeJobsData,
  getPrototypeMarketplaceData,
  getPrototypeVideosData,
} from "@/lib/prototype-data";
import { mapArticleToNews, mapArticleToTopStory } from "@/lib/mappers/article";
import { mapJob } from "@/lib/mappers/job";
import { mapListing } from "@/lib/mappers/listing";
import { mapVideoToClip } from "@/lib/mappers/video";
import type { CourseListing, CulturePillar, CultureStory, HistoryFact, HistoryPillar, HistoryStory, UniquenessFact, VideoClip, WeatherSnapshot } from "@/lib/types";
import type { PollOption } from "@/lib/types";

const articleInclude = {
  source: { select: { name: true, baseUrl: true } },
  ingests: { select: { rawUrl: true }, take: 1 },
} as const;

export async function getPublishedArticles(opts?: {
  district?: string;
  /** Any of these districts (division filter); ignored when `district` is set */
  districts?: string[];
  category?: string;
  excludeCategories?: string[];
  breaking?: boolean;
  featured?: boolean;
  limit?: number;
  search?: string;
}) {
  if (await isPrototypeMode()) {
    let rows = getPrototypeArticleRows();
    if (opts?.district) rows = rows.filter((r) => r.district === opts.district);
    else if (opts?.districts?.length) rows = rows.filter((r) => opts.districts!.includes(r.district));
    if (opts?.category) rows = rows.filter((r) => r.category === opts.category);
    if (opts?.excludeCategories?.length) {
      rows = rows.filter((r) => !opts.excludeCategories!.includes(r.category));
    }
    if (opts?.breaking) rows = rows.filter((r) => r.breaking);
    if (opts?.search && isSearchable(opts.search)) {
      const tokens = searchTokens(opts.search);
      rows = rows.filter((r) => matchesAllTokens(tokens, [r.title, r.titleHindi, r.excerpt, r.excerptHindi, r.district]));
    }
    if (opts?.featured && rows.length > 0) {
      return [rows.find((r) => r.breaking) ?? rows[0]];
    }
    return rows.slice(0, opts?.limit ?? 50);
  }

  if (!(await isDatabaseReady())) return [];

  const now = new Date();
  const where = {
    published: true,
    OR: [
      { expiresAt: null },
      { expiresAt: { gt: now } },
      { pinnedUntil: { gt: now } },
    ],
    ...(opts?.district
      ? { district: opts.district }
      : opts?.districts?.length
        ? { district: { in: opts.districts } }
        : {}),
    ...(opts?.category
      ? { category: opts.category }
      : opts?.excludeCategories?.length
        ? { category: { notIn: opts.excludeCategories } }
        : {}),
    ...(opts?.breaking ? { breaking: true } : {}),
    ...(opts?.search && isSearchable(opts.search) ? articleSearchWhere(searchTokens(opts.search)) : {}),
  };

  const articles = await prisma.article.findMany({
    where,
    orderBy: { publishedAt: "desc" },
    take: opts?.limit ?? 50,
    include: articleInclude,
  });

  if (opts?.featured && articles.length > 0) {
    const featured =
      articles.find((a) => a.breaking) ?? articles[0];
    return [featured];
  }

  return articles;
}

export async function getArticleBySlug(slug: string) {
  if (await isPrototypeMode()) return getPrototypeArticleBySlug(slug);
  if (!(await isDatabaseReady())) return null;
  return prisma.article.findFirst({
    where: { slug, published: true },
    include: articleInclude,
  });
}

export async function getHomePageData() {
  const empty = {
    featured: null,
    topStories: [],
    marketplace: [],
    jobs: [],
    poll: null,
    weather: [],
    db: false,
    prototype: false,
  };

  if (await isPrototypeMode()) {
    const p = getPrototypeHomeData();
    return { ...p, db: false, prototype: true };
  }

  if (!(await isDatabaseReady())) return empty;

  const [articles, listings, jobs, poll, weather] = await Promise.all([
    getPublishedArticles({ limit: 8 }),
    prisma.listing.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    prisma.job.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.poll.findFirst({
      where: { active: true },
      include: { options: { orderBy: { id: "asc" } } },
    }),
    prisma.weatherSnapshot.findMany({ orderBy: { district: "asc" } }),
  ]);

  const featuredRaw =
    articles.find((a) => a.breaking) ?? articles[0] ?? null;
  const topRaw = articles
    .filter((a) => a.id !== featuredRaw?.id)
    .slice(0, 4);

  return {
    featured: featuredRaw ? mapArticleToNews(featuredRaw) : null,
    topStories: topRaw.map(mapArticleToTopStory),
    marketplace: listings.map(mapListing),
    jobs: jobs.map(mapJob),
    poll: poll
      ? {
          id: poll.id,
          question: poll.question,
          questionEn: poll.questionEn ?? undefined,
          options: poll.options.map((o) => ({
            id: o.id,
            label: o.label,
            labelEn: o.labelEn,
            votes: o.votes,
          })),
          optionsEn: poll.options.map((o) => ({
            id: o.id,
            label: o.labelEn ?? o.label,
            votes: o.votes,
          })),
        }
      : null,
    weather: weather.map((w) => ({
      district: w.district as WeatherSnapshot["district"],
      tempC: w.tempC,
      condition: w.condition,
      conditionHi: w.conditionHi ?? undefined,
      featured: w.featured,
    })),
    db: true,
    prototype: false,
  };
}

function inDistricts<T extends { district: string }>(rows: T[], districts?: string[]): T[] {
  return districts?.length ? rows.filter((r) => districts.includes(r.district)) : rows;
}

export async function getJobsPageData(districts?: string[]) {
  if (await isPrototypeMode()) {
    const p = getPrototypeJobsData();
    const featured = p.featured && inDistricts([p.featured], districts)[0];
    return { ...p, jobs: inDistricts(p.jobs, districts), featured: featured ?? null, db: false };
  }
  const districtWhere = districts?.length ? { district: { in: districts } } : {};

  if (!(await isDatabaseReady())) {
    return { jobs: [], featured: null, courses: [], db: false, prototype: false };
  }

  const [jobs, featured, courses] = await Promise.all([
    prisma.job.findMany({
      where: { published: true, featured: false, ...districtWhere },
      orderBy: { createdAt: "desc" },
    }),
    prisma.job.findFirst({ where: { published: true, featured: true, ...districtWhere } }),
    prisma.course.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const coursesMapped: CourseListing[] = courses.map((c) => ({
    id: c.id,
    title: c.title,
    provider: c.provider,
    duration: c.duration,
    mode: c.mode as CourseListing["mode"],
    fee: c.fee,
    category: c.category,
  }));

  return {
    jobs: jobs.map(mapJob),
    featured: featured ? mapJob(featured) : null,
    courses: coursesMapped,
    db: true,
    prototype: false,
  };
}

export async function getMarketplaceData(districts?: string[]) {
  if (await isPrototypeMode()) {
    const p = getPrototypeMarketplaceData();
    return { listings: inDistricts(p.listings, districts), db: false, prototype: true };
  }

  if (!(await isDatabaseReady())) {
    return { listings: [], db: false, prototype: false };
  }
  const listings = await prisma.listing.findMany({
    where: { published: true, ...(districts?.length ? { district: { in: districts } } : {}) },
    orderBy: { createdAt: "desc" },
  });
  return { listings: listings.map(mapListing), db: true, prototype: false };
}

export async function getCultureData() {
  if (await isPrototypeMode()) {
    const p = getPrototypeCultureData();
    return { ...p, db: false };
  }

  if (!(await isDatabaseReady())) {
    return {
      pillars: [] as CulturePillar[],
      facts: [] as UniquenessFact[],
      stories: [] as CultureStory[],
      db: false,
      prototype: false,
    };
  }

  const [pillars, facts, stories] = await Promise.all([
    prisma.culturePillar.findMany({ orderBy: { sort: "asc" } }),
    prisma.uniquenessFact.findMany({ orderBy: { sort: "asc" } }),
    prisma.cultureStory.findMany({
      where: { published: true },
      orderBy: [{ sort: "asc" }, { id: "asc" }],
    }),
  ]);

  return {
    pillars: pillars.map((p) => ({
      id: p.id,
      title: p.title,
      emoji: p.emoji,
      color: p.color,
      excerpt: p.excerpt,
    })),
    facts: facts.map((f) => ({
      id: f.id,
      title: f.title,
      emoji: f.emoji,
      fact: f.fact,
    })),
    stories: stories.map((s) => ({
      id: s.id,
      kind: s.kind.toLowerCase() as CultureStory["kind"],
      title: s.title,
      titleHindi: s.titleHindi ?? undefined,
      pillar: s.pillar as CultureStory["pillar"],
      excerpt: s.excerpt,
      excerptHindi: s.excerptHindi ?? undefined,
      body: s.body ?? undefined,
      bodyHindi: s.bodyHindi ?? undefined,
      author: s.author ?? undefined,
      authorHindi: s.authorHindi ?? undefined,
      district: s.district ?? undefined,
      era: s.era ?? undefined,
      eraHindi: s.eraHindi ?? undefined,
      sourceName: s.sourceName ?? undefined,
      sourceUrl: s.sourceUrl ?? undefined,
      sourceNote: s.sourceNote ?? undefined,
      sourceNoteHindi: s.sourceNoteHindi ?? undefined,
      sort: s.sort,
    })),
    db: true,
    prototype: false,
  };
}

export async function getHistoryData() {
  if (await isPrototypeMode()) {
    const p = getPrototypeHistoryData();
    return { ...p, db: false };
  }

  if (!(await isDatabaseReady())) {
    return {
      pillars: [] as HistoryPillar[],
      facts: [] as HistoryFact[],
      stories: [] as HistoryStory[],
      db: false,
      prototype: false,
    };
  }

  const [pillars, facts, stories] = await Promise.all([
    prisma.historyPillar.findMany({ orderBy: { sort: "asc" } }),
    prisma.historyFact.findMany({ orderBy: { sort: "asc" } }),
    prisma.historyStory.findMany({
      where: { published: true },
      orderBy: { id: "asc" },
    }),
  ]);

  return {
    pillars: pillars.map((p) => ({
      id: p.id,
      title: p.title,
      emoji: p.emoji,
      color: p.color,
      excerpt: p.excerpt,
    })),
    facts: facts.map((f) => ({
      id: f.id,
      title: f.title,
      emoji: f.emoji,
      fact: f.fact,
      detail: f.detail || undefined,
      undisclosed: f.undisclosed,
    })),
    stories: stories.map((s) => ({
      id: s.id,
      title: s.title,
      era: s.era as HistoryStory["era"],
      excerpt: s.excerpt,
      detail: s.detail || undefined,
      readMinutes: s.readMinutes ?? undefined,
      featured: s.featured,
    })),
    db: true,
    prototype: false,
  };
}

export async function getAdTiers() {
  if (await isPrototypeMode()) {
    const p = getPrototypeAdTiers();
    return { tiers: p.tiers, db: false, prototype: true };
  }

  if (!(await isDatabaseReady())) return { tiers: [], db: false, prototype: false };
  const tiers = await prisma.adTierConfig.findMany({ orderBy: { price: "asc" } });
  return {
    tiers: tiers.map((t) => ({
      id: t.id,
      name: t.name,
      price: t.price,
      pricePeriod: t.pricePeriod as "week" | "month",
      placement: t.placement,
      features: t.features,
      highlighted: t.highlighted,
      badge: t.badge ?? undefined,
    })),
    db: true,
    prototype: false,
  };
}

export async function getBreakingHeadlines() {
  if (await isPrototypeMode()) return getPrototypeBreaking();

  if (!(await isDatabaseReady())) {
    return { headlines: [], headlinesEn: [] };
  }
  const articles = await getPublishedArticles({ breaking: true, limit: 5 });
  if (articles.length === 0) {
    const latest = await getPublishedArticles({ limit: 5 });
    return {
      headlines: latest.map((a) => a.titleHindi ?? a.title),
      headlinesEn: latest.map((a) => a.title),
    };
  }
  return {
    headlines: articles.map((a) => a.titleHindi ?? a.title),
    headlinesEn: articles.map((a) => a.title),
  };
}

export async function getPublishedVideos(opts?: {
  short?: boolean;
  featured?: boolean;
  limit?: number;
}) {
  if (await isPrototypeMode()) {
    let list = getPrototypeVideosData().videos;
    if (opts?.short) list = list.filter((v) => v.isShort);
    if (opts?.featured) list = list.filter((v) => v.featured);
    return list.slice(0, opts?.limit ?? 50);
  }

  if (!(await isDatabaseReady())) return [] as VideoClip[];

  const rows = await prisma.video.findMany({
    where: {
      published: true,
      ...(opts?.short !== undefined ? { isShort: opts.short } : {}),
      ...(opts?.featured ? { featured: true } : {}),
    },
    orderBy: { publishedAt: "desc" },
    take: opts?.limit ?? 50,
  });

  return rows.map(mapVideoToClip);
}

export async function getVideoBySlug(slug: string) {
  if (await isPrototypeMode()) {
    return getPrototypeVideosData().videos.find((v) => v.slug === slug) ?? null;
  }

  if (!(await isDatabaseReady())) return null;

  const row = await prisma.video.findFirst({
    where: { slug, published: true },
  });
  return row ? mapVideoToClip(row) : null;
}

export type PollData = {
  question: string;
  questionEn?: string;
  options: PollOption[];
  optionsEn: PollOption[];
};
