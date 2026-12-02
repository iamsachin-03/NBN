import { prisma } from "@/lib/db/prisma";
import { processReviewQueue } from "@/lib/agents/publish-agent";

/**
 * Review Agent — scores RAW ingests; auto-approves tier-1 govt when score ≥ 0.75;
 * routes others to human queue or rejects.
 */
export async function runReviewAgent() {
  return processReviewQueue();
}

export async function logReviewRun(
  result: Awaited<ReturnType<typeof runReviewAgent>>
) {
  await prisma.agentRunLog.create({
    data: {
      agentType: "review_agent",
      status: "SUCCESS",
      summary: JSON.stringify(result),
      endedAt: new Date(),
    },
  });
}
