import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { isPrototypeMode } from "@/lib/prototype";
import type { PublicSourceRow } from "@/lib/types/public-source";

const PROTOTYPE_SOURCES: PublicSourceRow[] = [
  {
    id: "proto-bihar-gov",
    name: "Bihar Government Portal",
    baseUrl: "https://state.bihar.gov.in",
    type: "GOVERNMENT",
    trustLevel: "TIER_1_GOV",
    targetSection: "NEWS",
    verifiedAt: new Date().toISOString(),
    lastFetchedAt: new Date().toISOString(),
    ingestCount: 42,
    articlesPublished: 8,
  },
  {
    id: "proto-wrd",
    name: "Bihar WRD Flood Bulletin",
    baseUrl: "https://wrdbihar.gov.in",
    type: "GOVERNMENT",
    trustLevel: "TIER_1_GOV",
    targetSection: "NEWS",
    verifiedAt: new Date().toISOString(),
    lastFetchedAt: new Date().toISOString(),
    ingestCount: 28,
    articlesPublished: 5,
  },
  {
    id: "proto-lnmu",
    name: "LNMU Darbhanga",
    baseUrl: "https://lnmu.ac.in",
    type: "INSTITUTE",
    trustLevel: "TIER_2_INSTITUTE",
    targetSection: "NEWS",
    verifiedAt: new Date().toISOString(),
    lastFetchedAt: null,
    ingestCount: 0,
    articlesPublished: 0,
  },
  {
    id: "proto-google-nb",
    name: "Google News — North Bihar",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY",
    trustLevel: "TIER_3_COMMERCIAL",
    targetSection: "NEWS",
    verifiedAt: new Date().toISOString(),
    lastFetchedAt: new Date().toISOString(),
    ingestCount: 156,
    articlesPublished: 24,
  },
  {
    id: "proto-history",
    name: "Google News — Mithila History",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY",
    trustLevel: "TIER_3_COMMERCIAL",
    targetSection: "HISTORY",
    verifiedAt: new Date().toISOString(),
    lastFetchedAt: new Date().toISOString(),
    ingestCount: 64,
    articlesPublished: 12,
  },
];

export async function getPublicSources(): Promise<PublicSourceRow[]> {
  if (await isPrototypeMode()) {
    return PROTOTYPE_SOURCES;
  }

  if (!(await isDatabaseReady())) {
    return [];
  }

  const rows = await prisma.verifiedSource.findMany({
    where: { isActive: true },
    orderBy: [{ trustLevel: "asc" }, { name: "asc" }],
    include: {
      ingests: {
        select: { scrapedAt: true },
        orderBy: { scrapedAt: "desc" },
        take: 1,
      },
      _count: { select: { ingests: true, articles: true } },
    },
  });

  return rows.map((s) => ({
    id: s.id,
    name: s.name,
    baseUrl: s.baseUrl,
    type: s.type,
    trustLevel: s.trustLevel,
    targetSection: s.targetSection,
    verifiedAt: s.verifiedAt?.toISOString() ?? null,
    lastFetchedAt: s.ingests[0]?.scrapedAt?.toISOString() ?? null,
    ingestCount: s._count.ingests,
    articlesPublished: s._count.articles,
  }));
}

export async function getPublicSourceStats(sources: PublicSourceRow[]) {
  const withFetch = sources.filter((s) => s.lastFetchedAt).length;
  const publishedTotal = sources.reduce((n, s) => n + s.articlesPublished, 0);
  return {
    activeSources: sources.length,
    monitoredRecently: withFetch,
    articlesFromSources: publishedTotal,
  };
}
