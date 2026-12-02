import { scrapeAllActiveSources, scrapeHistorySources } from "@/lib/agents/scraper-agent";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";
import { processReviewQueue, publishApprovedIngests } from "@/lib/agents/publish-agent";
import { prisma } from "@/lib/db/prisma";
import { archiveExpiredArticles } from "@/lib/content-retention";

export type PipelineResult = {
  fetch: Awaited<ReturnType<typeof scrapeAllActiveSources>>;
  correspondent: Awaited<ReturnType<typeof runCorrespondentAgent>>;
  review: Awaited<ReturnType<typeof processReviewQueue>>;
  published: number;
  archived: number;
};

/**
 * Full news pipeline for minimum ops (1 editor + cron):
 * 1. Fetch Agent — scrape North Bihar sources
 * 2. Correspondent Agent — process field drafts
 * 3. Review Agent — score & route to queue / auto-approve
 * 4. Publish Agent — publish approved stories
 */
export async function runFullPipeline(): Promise<PipelineResult> {
  const fetch = await scrapeAllActiveSources();
  const correspondent = await runCorrespondentAgent();
  const review = await processReviewQueue();
  const published = await publishApprovedIngests();
  const archived = await archiveExpiredArticles();

  return { fetch, correspondent, review, published, archived };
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
