import { prisma } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";

/** A normal live-wire story is visible for one week unless an editor pins it. */
export const DEFAULT_NEWS_RETENTION_DAYS = 7;

export function defaultArticleExpiry(from = new Date()): Date {
  return new Date(from.getTime() + DEFAULT_NEWS_RETENTION_DAYS * 24 * 60 * 60 * 1000);
}

/**
 * Remove expired stories from public feeds without deleting editorial history.
 * This is intentionally an unpublish operation: an editor can restore any item.
 */
export async function archiveExpiredArticles(now = new Date()): Promise<number> {
  const result = await prisma.article.updateMany({
    where: {
      published: true,
      expiresAt: { lte: now },
      OR: [{ pinnedUntil: null }, { pinnedUntil: { lte: now } }],
    },
    data: { published: false, breaking: false },
  });
  if (result.count) await invalidateArticleCache();
  return result.count;
}
