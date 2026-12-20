import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { UNKNOWN_DISTRICT } from "@/lib/agents/north-bihar";
import { mergeCitations, parseCitations, verificationFor, type Citation } from "@/lib/newsroom/citations";
import { isSameStory, titleKeyOf } from "@/lib/newsroom/text";

const CLUSTER_WINDOW_HOURS = 72;
const ARTICLE_SWEEP_DAYS = 7;

type Candidate = {
  id: string;
  titleKey: string | null;
  district: string | null;
  status: string;
  hasFullText: boolean;
  articleId: string | null;
};

function sameArea(a: string | null, b: string | null): boolean {
  return !a || !b || a === UNKNOWN_DISTRICT || b === UNKNOWN_DISTRICT || a === b;
}

/** The lead ingest of an existing cluster for the same event, if any. */
export async function findClusterLead(titleKey: string, district: string | null): Promise<Candidate | null> {
  if (titleKey.split(" ").length < 3) return null;
  const since = new Date(Date.now() - CLUSTER_WINDOW_HOURS * 3_600_000);
  const leads = await prisma.scrapedIngest.findMany({
    where: { scrapedAt: { gte: since }, clusterLeadId: null, titleKey: { not: null }, status: { notIn: ["REJECTED", "EXPIRED"] } },
    select: { id: true, titleKey: true, district: true, status: true, hasFullText: true, articleId: true },
    orderBy: { scrapedAt: "asc" },
  });
  return leads.find((l) => sameArea(l.district, district) && isSameStory(titleKey, l.titleKey!)) ?? null;
}

/**
 * A full-text report replaces a headline-only lead that has not been published, so the cluster drafts from
 * real text; the old lead and its followers become corroboration for the new one.
 */
export async function promoteLead(oldLeadId: string, newLeadId: string) {
  await prisma.$transaction([
    prisma.scrapedIngest.updateMany({ where: { clusterLeadId: oldLeadId }, data: { clusterLeadId: newLeadId } }),
    prisma.scrapedIngest.update({ where: { id: oldLeadId }, data: { clusterLeadId: newLeadId, status: "DUPLICATE" } }),
  ]);
}

/** Records a later report on an already-published story and upgrades single-source to corroborated. */
export async function attachCitation(articleId: string, citation: Citation) {
  const article = await prisma.article.findUnique({ where: { id: articleId }, select: { citations: true, verification: true } });
  if (!article) return;
  const citations = mergeCitations(parseCitations(article.citations), [citation]);
  const verification = verificationFor(article.verification, citations);
  if (citations.length === parseCitations(article.citations).length && verification === article.verification) return;
  await prisma.article.update({
    where: { id: articleId },
    data: { citations: citations as Prisma.InputJsonValue, verification },
  });
}

/**
 * Sweeps recent published stories for duplicates the ingest-time check missed (e.g. two official releases of
 * the same event with different spellings). Keeps the earliest, carries the others' citations over, unpublishes
 * the rest.
 */
export async function mergeDuplicateArticles(): Promise<number> {
  const since = new Date(Date.now() - ARTICLE_SWEEP_DAYS * 24 * 3_600_000);
  const articles = await prisma.article.findMany({
    where: { published: true, publishedAt: { gte: since } },
    select: { id: true, title: true, district: true, citations: true, verification: true, sourceUrl: true },
    orderBy: { publishedAt: "asc" },
  });
  const keepers: (typeof articles[number] & { key: string })[] = [];
  let merged = 0;
  for (const article of articles) {
    const key = titleKeyOf(article.title);
    const keeper = keepers.find((k) => sameArea(k.district, article.district) && isSameStory(key, k.key, true));
    if (!keeper) {
      keepers.push({ ...article, key });
      continue;
    }
    const citations = mergeCitations(parseCitations(keeper.citations), parseCitations(article.citations));
    keeper.citations = citations as Prisma.JsonValue;
    keeper.verification = verificationFor(keeper.verification, citations);
    await prisma.$transaction([
      prisma.article.update({
        where: { id: keeper.id },
        data: { citations: citations as Prisma.InputJsonValue, verification: keeper.verification },
      }),
      prisma.article.update({ where: { id: article.id }, data: { published: false } }),
      prisma.scrapedIngest.updateMany({ where: { articleId: article.id }, data: { articleId: keeper.id } }),
    ]);
    merged++;
  }
  if (merged > 0) await invalidateArticleCache();
  return merged;
}
