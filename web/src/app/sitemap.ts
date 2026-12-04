import type { MetadataRoute } from "next";
import { ART_FORMS, CULTURE_ZONES } from "@/data/culture-atlas";
import { HISTORY_ERAS } from "@/data/history-atlas";
import { MUSEUM_GALLERIES } from "@/data/museum-collection";
import { isDatabaseReady, prisma } from "@/lib/db/prisma";
import { DISTRICT_INFO, DIVISIONS, districtHref, divisionHref } from "@/lib/geo";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

const MAX_DB_ENTRIES = 5000;

type Entry = MetadataRoute.Sitemap[number];

const STATIC_PAGES: [string, Entry["changeFrequency"], number][] = [
  ["/", "hourly", 1],
  ["/news", "hourly", 0.9],
  ["/jobs", "daily", 0.8],
  ["/services", "weekly", 0.8],
  ["/regions", "daily", 0.7],
  ["/heritage", "weekly", 0.7],
  ["/culture", "weekly", 0.7],
  ["/history", "weekly", 0.6],
  ["/videos", "daily", 0.6],
  ["/marketplace", "daily", 0.6],
  ["/business", "weekly", 0.5],
  ["/patna", "daily", 0.5],
  ["/kids", "monthly", 0.4],
  ["/museum", "monthly", 0.6],
  ["/correspondents", "weekly", 0.4],
  ["/advertise", "monthly", 0.3],
  ["/about", "monthly", 0.3],
  ["/how-we-verify", "monthly", 0.3],
  ["/sources", "weekly", 0.3],
  ["/contact", "yearly", 0.2],
  ["/privacy", "yearly", 0.1],
  ["/terms", "yearly", 0.1],
];

async function databaseEntries(): Promise<Entry[]> {
  if (!(await isDatabaseReady())) return [];
  const [articles, videos] = await Promise.all([
    prisma.article.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
      take: MAX_DB_ENTRIES,
    }),
    prisma.video.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
      take: MAX_DB_ENTRIES,
    }),
  ]);
  return [
    ...articles.map((a) => ({ url: absoluteUrl(`/news/${a.slug}`), lastModified: a.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...videos.map((v) => ({ url: absoluteUrl(`/videos/${v.slug}`), lastModified: v.updatedAt, changeFrequency: "monthly" as const, priority: 0.4 })),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: Entry[] = STATIC_PAGES.map(([path, changeFrequency, priority]) => ({ url: absoluteUrl(path), changeFrequency, priority }));
  const regions: Entry[] = [
    ...DIVISIONS.map((d) => ({ url: absoluteUrl(divisionHref(d.id)), changeFrequency: "daily" as const, priority: 0.6 })),
    ...DISTRICT_INFO.map((d) => ({ url: absoluteUrl(districtHref(d)), changeFrequency: "daily" as const, priority: 0.6 })),
  ];
  const culture: Entry[] = [
    ...CULTURE_ZONES.map((z) => ({ url: absoluteUrl(`/culture/${z.id}`), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...ART_FORMS.map((a) => ({ url: absoluteUrl(`/culture/art/${a.id}`), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...HISTORY_ERAS.map((e) => ({ url: absoluteUrl(`/history/${e.id}`), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...MUSEUM_GALLERIES.map((g) => ({ url: absoluteUrl(`/museum/${g.id}`), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
  return [...pages, ...regions, ...culture, ...(await databaseEntries())];
}
