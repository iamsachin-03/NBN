/**
 * Daily agent pipeline — run via cron:
 *   curl -X POST http://localhost:3000/api/agents/daily -H "x-cron-secret: $AGENT_CRON_SECRET"
 * Or: npm run agents:daily
 */
import { prisma } from "../src/lib/db/prisma";
import { runFullPipeline } from "../src/lib/agents/pipeline";

async function main() {
  const log = await prisma.agentRunLog.create({
    data: { agentType: "daily_pipeline_cli", status: "RUNNING" },
  });

  try {
    const result = await runFullPipeline();
    console.log(JSON.stringify(result, null, 2));

    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: {
        status: "SUCCESS",
        summary: JSON.stringify(result),
        endedAt: new Date(),
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "failed";
    await prisma.agentRunLog.update({
      where: { id: log.id },
      data: { status: "FAILED", error: msg, endedAt: new Date() },
    });
    throw e;
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
