import { prisma } from "@/lib/db/prisma";
import { scrapeAllActiveSources } from "@/lib/agents/scraper-agent";

/**
 * Fetch Agent — scrapes verified RSS/HTML sources and ingests
 * North-Bihar-relevant stories only.
 */
export async function runFetchAgent() {
  return scrapeAllActiveSources();
}

export async function logFetchRun(result: Awaited<ReturnType<typeof runFetchAgent>>) {
  await prisma.agentRunLog.create({
    data: {
      agentType: "fetch_agent",
      status: "SUCCESS",
      summary: JSON.stringify(result),
      endedAt: new Date(),
    },
  });
}
