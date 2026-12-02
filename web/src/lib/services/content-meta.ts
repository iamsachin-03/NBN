import { prisma, isDatabaseReady } from "@/lib/db/prisma";
import { isPrototypeMode } from "@/lib/prototype";
import { articles } from "@/data/mock";

export async function getContentFeedMeta() {
  const prototype = await isPrototypeMode();
  const now = new Date();

  if (prototype) {
    const latestMinutesAgo = 20;
    return {
      prototype: true,
      serverTime: now.toISOString(),
      lastAgentRun: new Date(now.getTime() - 35 * 60 * 1000).toISOString(),
      lastAgentType: "PUBLISH",
      lastNewsPublished: new Date(
        now.getTime() - latestMinutesAgo * 60 * 1000
      ).toISOString(),
      lastNewsUpdated: new Date(now.getTime() - 12 * 60 * 1000).toISOString(),
      publishedArticleCount: articles.length,
    };
  }

  if (!(await isDatabaseReady())) {
    return {
      prototype,
      serverTime: now.toISOString(),
      lastAgentRun: null,
      lastNewsPublished: null,
      publishedArticleCount: 0,
    };
  }

  const [lastAgentRun, lastArticle, publishedArticleCount] = await Promise.all([
    prisma.agentRunLog.findFirst({
      where: { status: "SUCCESS", endedAt: { not: null } },
      orderBy: { endedAt: "desc" },
      select: { agentType: true, endedAt: true },
    }),
    prisma.article.findFirst({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      select: { publishedAt: true, updatedAt: true },
    }),
    prisma.article.count({ where: { published: true } }),
  ]);

  return {
    prototype,
    serverTime: now.toISOString(),
    lastAgentRun: lastAgentRun?.endedAt?.toISOString() ?? null,
    lastAgentType: lastAgentRun?.agentType ?? null,
    lastNewsPublished: lastArticle?.publishedAt?.toISOString() ?? null,
    lastNewsUpdated: lastArticle?.updatedAt?.toISOString() ?? null,
    publishedArticleCount,
  };
}
