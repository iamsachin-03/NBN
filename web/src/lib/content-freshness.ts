/** Content age tiers — helps viewers separate live news from older/static listings */

export type FreshnessTier = "live" | "new" | "recent" | "older" | "archive";

const MS_HOUR = 60 * 60 * 1000;
const MS_DAY = 24 * MS_HOUR;

export const FRESHNESS_THRESHOLDS = {
  live: 2 * MS_HOUR,
  new: 24 * MS_HOUR,
  recent: 7 * MS_DAY,
  archive: 30 * MS_DAY,
} as const;

export function getFreshnessTier(iso: string): FreshnessTier {
  const age = Date.now() - new Date(iso).getTime();
  if (age < FRESHNESS_THRESHOLDS.live) return "live";
  if (age < FRESHNESS_THRESHOLDS.new) return "new";
  if (age < FRESHNESS_THRESHOLDS.recent) return "recent";
  if (age < FRESHNESS_THRESHOLDS.archive) return "older";
  return "archive";
}

export function getEffectiveContentDate(
  publishedAt: string,
  updatedAt?: string | null
): string {
  if (!updatedAt) return publishedAt;
  return new Date(updatedAt) > new Date(publishedAt) ? updatedAt : publishedAt;
}

export function wasContentUpdated(
  publishedAt: string,
  updatedAt?: string | null
): boolean {
  if (!updatedAt) return false;
  const diff =
    new Date(updatedAt).getTime() - new Date(publishedAt).getTime();
  return diff > 5 * 60 * 1000; // > 5 min counts as an update
}

export function getArticleFreshness(
  publishedAt: string,
  updatedAt?: string | null
): FreshnessTier {
  const effective = getEffectiveContentDate(publishedAt, updatedAt);
  return getFreshnessTier(effective);
}

/** Static directory content (jobs, listings) — treat as curated, not live wire */
export function getDirectoryFreshness(createdAt: string): FreshnessTier {
  const tier = getFreshnessTier(createdAt);
  if (tier === "live" || tier === "new") return "recent";
  return tier;
}
