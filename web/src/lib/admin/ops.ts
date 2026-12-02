import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { cacheFlushAll } from "@/lib/redis";
import { isPrototypeMode } from "@/lib/prototype";
import { runFullPipeline } from "@/lib/agents/pipeline";
import { scrapeAllActiveSources } from "@/lib/agents/scraper-agent";
import { runCorrespondentAgent } from "@/lib/agents/correspondent-agent";
import { processReviewQueue, publishApprovedIngests } from "@/lib/agents/publish-agent";

export type AdminAction =
  | "fetch"
  | "correspondent"
  | "review"
  | "publish"
  | "pipeline"
  | "refresh_cache";

export async function getAdminSystemStatus() {
  const dbReady = await isDatabaseReady();
  const prototypeMode = await isPrototypeMode();

  if (!dbReady) {
    return {
      database: { ready: false },
      content: null,
      site: {
        prototypeMode,
        nodeEnv: process.env.NODE_ENV ?? "development",
        authUrl: process.env.AUTH_URL ?? "",
        siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
      },
      agents: { logs: [] },
    };
  }

  const [
    articlesPublished,
    articlesDraft,
    pendingReview,
    rawIngests,
    correspondentDrafts,
    jobs,
    listings,
    videosPublished,
    sourcesActive,
    logs,
  ] = await Promise.all([
    prisma.article.count({ where: { published: true } }),
    prisma.article.count({ where: { published: false } }),
    prisma.scrapedIngest.count({ where: { status: "PENDING_REVIEW" } }),
    prisma.scrapedIngest.count({ where: { status: "RAW" } }),
    prisma.correspondentDraft.count({ where: { status: "SUBMITTED" } }),
    prisma.job.count(),
    prisma.listing.count(),
    prisma.video.count({ where: { published: true } }),
    prisma.verifiedSource.count({ where: { isActive: true } }),
    prisma.agentRunLog.findMany({
      orderBy: { startedAt: "desc" },
      take: 20,
      select: {
        id: true,
        agentType: true,
        status: true,
        summary: true,
        error: true,
        startedAt: true,
        endedAt: true,
      },
    }),
  ]);

  return {
    database: { ready: true },
    content: {
      articlesPublished,
      articlesDraft,
      pendingReview,
      rawIngests,
      correspondentDrafts,
      jobs,
      listings,
      videosPublished,
      sourcesActive,
    },
    site: {
      prototypeMode,
      nodeEnv: process.env.NODE_ENV ?? "development",
      authUrl: process.env.AUTH_URL ?? "",
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
      otpDevMode: process.env.OTP_DEV_MODE === "true",
    },
    agents: { logs },
  };
}

async function withAgentLog(
  agentType: string,
  fn: () => Promise<Record<string, unknown>>
) {
  const log = await prisma.agentRunLog.create({
    data: { agentType, status: "RUNNING" },
  });
  try {
    const result = await fn();
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: {
        status: "SUCCESS",
        summary: JSON.stringify(result),
        endedAt: new Date(),
      },
    });
    return { ok: true as const, ...result };
  } catch (e) {
    const message = e instanceof Error ? e.message : "Agent failed";
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: { status: "FAILED", error: message, endedAt: new Date() },
    });
    throw e;
  }
}

export async function runAdminAction(action: AdminAction) {
  switch (action) {
    case "fetch":
      return withAgentLog("fetch_agent", async () => scrapeAllActiveSources());
    case "correspondent":
      return withAgentLog("correspondent_agent", async () =>
        runCorrespondentAgent()
      );
    case "review":
      return withAgentLog("review_agent", async () => processReviewQueue());
    case "publish":
      return withAgentLog("publish_agent", async () => {
        const published = await publishApprovedIngests();
        return { published };
      });
    case "pipeline":
      return withAgentLog("full_pipeline", async () => {
        const result = await runFullPipeline();
        return result as unknown as Record<string, unknown>;
      });
    case "refresh_cache":
      const flushed = await cacheFlushAll();
      await invalidateArticleCache();
      return { ok: true, keysFlushed: flushed };
    default:
      throw new Error("Unknown action");
  }
}
