import type { PrismaClient, SourceTarget } from "@prisma/client";
import { CORRESPONDENT_SOURCE_NAME } from "../src/lib/agents/north-bihar";
import { SITE_DOMAIN, SITE_URL } from "../src/lib/brand";

export const PRODUCTION_SOURCES = [
  {
    name: "Google News — North Bihar",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=North+Bihar+Muzaffarpur+Darbhanga+Madhubani+Sitamarhi&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Seemanchal",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Seemanchal+Supaul+Purnia+Katihar+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Mithila",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Mithila+Darbhanga+Madhubani+Maithili&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Tirhut & Muzaffarpur",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Tirhut+Muzaffarpur+Vaishali+Samastipur+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Kosi belt",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Kosi+Saharsa+Madhepura+Supaul+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Champaran & Sitamarhi",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Champaran+Sitamarhi+Sheohar+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    // The portal homepage is evergreen; IPRD's press-release table is the state's official news wire.
    name: "Bihar Government Portal",
    baseUrl: "https://state.bihar.gov.in",
    type: "GOVERNMENT" as const,
    trustLevel: "TIER_1_GOV" as const,
    licenseRef: "GOVT-IPRD-BIHAR",
    domainAllowlist: ["state.bihar.gov.in", "bihar.gov.in"],
    scrapePath: "/prdbihar/SectionInformation.html?editForm&rowId=8931",
  },
  {
    name: "IPRD Bihar — CM press releases",
    baseUrl: "https://state.bihar.gov.in",
    type: "GOVERNMENT" as const,
    trustLevel: "TIER_1_GOV" as const,
    licenseRef: "GOVT-IPRD-BIHAR",
    domainAllowlist: ["state.bihar.gov.in", "bihar.gov.in"],
    scrapePath: "/prdbihar/SectionInformation.html?editForm&rowId=8930",
  },
  {
    // wrdbihar.gov.in no longer resolves; FMISC is WRD's flood-bulletin site.
    name: "Bihar WRD Flood Bulletin",
    baseUrl: "https://fmiscwrdbihar.gov.in",
    type: "GOVERNMENT" as const,
    trustLevel: "TIER_1_GOV" as const,
    licenseRef: "GOVT-WRD-BIHAR",
    domainAllowlist: ["fmiscwrdbihar.gov.in"],
    scrapePath: "/fmis/badsamachar.aspx",
  },
  {
    // lnmu.ac.in serves a Cloudflare bot challenge to every non-browser client.
    name: "LNMU Darbhanga",
    baseUrl: "https://lnmu.ac.in",
    type: "INSTITUTE" as const,
    trustLevel: "TIER_2_INSTITUTE" as const,
    domainAllowlist: ["lnmu.ac.in"],
    scrapePath: "/",
    isActive: false,
    lastFetchError: "Paused: lnmu.ac.in blocks automated clients with a Cloudflare challenge and has no feed.",
  },
  {
    name: CORRESPONDENT_SOURCE_NAME,
    baseUrl: SITE_URL.replace(/\/$/, ""),
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_2_INSTITUTE" as const,
    domainAllowlist: [SITE_DOMAIN, "localhost"],
  },
];

export const HISTORY_SOURCES = [
  {
    name: "Google News — Mithila History",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Mithila+history+heritage+Darbhanga+Madhubani+Maithili&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — North Bihar Heritage",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=North+Bihar+history+archaeology+heritage+monument&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Bihar Historical Sites",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Bihar+historical+ASI+excavation+fort+raj&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "LNMU Heritage & History",
    baseUrl: "https://lnmu.ac.in",
    type: "INSTITUTE" as const,
    trustLevel: "TIER_2_INSTITUTE" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["lnmu.ac.in"],
    scrapePath: "/",
    isActive: false,
    lastFetchError: "Paused: lnmu.ac.in blocks automated clients with a Cloudflare challenge and has no feed.",
  },
  {
    // The state homepage has no heritage listing; paused until an archives feed exists.
    name: "Bihar State Archives (Heritage)",
    baseUrl: "https://state.bihar.gov.in",
    type: "GOVERNMENT" as const,
    trustLevel: "TIER_1_GOV" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["state.bihar.gov.in", "bihar.gov.in"],
    scrapePath: "/",
    isActive: false,
    lastFetchError: "Paused: the portal homepage is evergreen, not a heritage listing.",
  },
  {
    name: "Google News — Champaran & Tirhut History",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Champaran+Tirhut+history+indigo+Gandhi+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Maithili Heritage",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Maithili+heritage+language+manuscript+Vidyapati&hl=en-IN&gl=IN&ceid=IN:en",
  },
  {
    name: "Google News — Kosi River History",
    baseUrl: "https://news.google.com",
    type: "NEWS_AGENCY" as const,
    trustLevel: "TIER_3_COMMERCIAL" as const,
    targetSection: "HISTORY" as const,
    domainAllowlist: ["news.google.com", "google.com"],
    rssUrl:
      "https://news.google.com/rss/search?q=Kosi+river+history+flood+embankment+Bihar&hl=en-IN&gl=IN&ceid=IN:en",
  },
];

type CatalogSource = (typeof PRODUCTION_SOURCES)[number] & {
  targetSection?: SourceTarget;
  isActive?: boolean;
  lastFetchError?: string;
};

/**
 * Creates missing sources and re-applies the catalogue's endpoint fields (URL, path, feed, allowlist,
 * active flag) to existing ones by name, so fixes to official endpoints reach databases seeded earlier.
 */
export async function syncSources(prisma: PrismaClient, verifierId?: string) {
  const changes: string[] = [];
  for (const s of [...PRODUCTION_SOURCES, ...HISTORY_SOURCES] as CatalogSource[]) {
    const existing = await prisma.verifiedSource.findFirst({ where: { name: s.name } });
    const endpoint = {
      baseUrl: s.baseUrl,
      scrapePath: "scrapePath" in s ? (s.scrapePath as string) : null,
      rssUrl: "rssUrl" in s ? (s.rssUrl as string) : null,
      domainAllowlist: s.domainAllowlist,
      isActive: s.isActive ?? true,
      ...(s.targetSection ? { targetSection: s.targetSection } : {}),
      ...(s.isActive === false ? { lastFetchError: s.lastFetchError ?? "Paused in source catalogue" } : {}),
    };
    if (!existing) {
      await prisma.verifiedSource.create({
        data: { ...s, ...endpoint, verifiedAt: new Date(), verifiedById: verifierId },
      });
      changes.push(`created ${s.name}`);
      continue;
    }
    const drift =
      existing.baseUrl !== endpoint.baseUrl ||
      existing.scrapePath !== endpoint.scrapePath ||
      existing.rssUrl !== endpoint.rssUrl ||
      existing.isActive !== endpoint.isActive ||
      existing.domainAllowlist.join() !== endpoint.domainAllowlist.join();
    if (drift || (s.targetSection && existing.targetSection !== s.targetSection)) {
      await prisma.verifiedSource.update({
        where: { id: existing.id },
        data: { ...endpoint, ...(drift && endpoint.isActive ? { failureStreak: 0, lastFetchError: null } : {}) },
      });
      changes.push(`updated ${s.name}`);
    }
  }
  return changes;
}
