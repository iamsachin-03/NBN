/**
 * History heritage pipeline — fetch history-targeted sources only:
 *   npm run agents:history
 */
import { prisma } from "../src/lib/db/prisma";
import { runHistoryPipeline } from "../src/lib/agents/pipeline";

async function main() {
  const log = await prisma.agentRunLog.create({
    data: { agentType: "history_pipeline_cli", status: "RUNNING" },
  });

  try {
    const result = await runHistoryPipeline();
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
