import { scrapeAllActiveSources, scrapeHistorySources } from "@/lib/agents/scraper-agent";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";
import { fillMissingFormats, processReviewQueue, publishApprovedIngests } from "@/lib/agents/publish-agent";
import { prisma } from "@/lib/db/prisma";
import { archiveExpiredArticles } from "@/lib/content-retention";
import { mergeDuplicateArticles } from "@/lib/newsroom/cluster";

export type PipelineResult = {
  fetch: Awaited<ReturnType<typeof scrapeAllActiveSources>>;
  correspondent: Awaited<ReturnType<typeof runCorrespondentAgent>>;
  review: Awaited<ReturnType<typeof processReviewQueue>>;
  published: number;
  merged: number;
  formatted: number;
  archived: number;
};

/**
 * Full news pipeline for a small desk (2–3 editors + scheduler):
 * 1. Fetch Agent — district feeds, official sources, corroboration feeds; clusters repeat reports
 * 2. Correspondent Agent — process field drafts
 * 3. Review Agent — confidence routing: auto-publish, editor queue, hold, reject; expires stale queue items
 * 4. Publish Agent — briefs with citations and honest verification labels
 * 5. Merge duplicates that slipped through, archive expired stories
 */
export async function runFullPipeline(): Promise<PipelineResult> {
  const fetch = await scrapeAllActiveSources();
  const correspondent = await runCorrespondentAgent();
  const review = await processReviewQueue();
  const published = await publishApprovedIngests();
  const merged = await mergeDuplicateArticles();
  const formatted = await fillMissingFormats();
  const archived = await archiveExpiredArticles();

  return { fetch, correspondent, review, published, merged, formatted, archived };
}

export type HistoryPipelineResult = {
  fetch: Awaited<ReturnType<typeof scrapeHistorySources>>;
  review: Awaited<ReturnType<typeof processReviewQueue>>;
  published: number;
};

/** Fetch → review → publish for heritage/history sources only */
export async function runHistoryPipeline(): Promise<HistoryPipelineResult> {
  await resetRejectedHistoryIngests();
  const fetch = await scrapeHistorySources();
  const review = await processReviewQueue();
  const published = await publishApprovedIngests();
  return { fetch, review, published };
}

async function resetRejectedHistoryIngests(): Promise<number> {
  const historySources = await prisma.verifiedSource.findMany({
    where: { targetSection: "HISTORY" },
    select: { id: true },
  });
  const ids = historySources.map((s) => s.id);
  if (ids.length === 0) return 0;

  const rejected = await prisma.scrapedIngest.findMany({
    where: { sourceId: { in: ids }, status: "REJECTED" },
    select: { id: true },
  });
  if (rejected.length === 0) return 0;

  const ingestIds = rejected.map((r) => r.id);
  await prisma.contentReview.deleteMany({
    where: { ingestId: { in: ingestIds } },
  });
  await prisma.scrapedIngest.updateMany({
    where: { id: { in: ingestIds } },
    data: { status: "RAW" },
  });
  return ingestIds.length;
}

export async function logPipelineRun(result: PipelineResult) {
  await prisma.agentRunLog.create({
    data: {
      agentType: "full_pipeline",
      status: "SUCCESS",
      summary: JSON.stringify(result),
      endedAt: new Date(),
    },
  });
}
