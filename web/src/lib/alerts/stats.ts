import type { AlertChannel, AlertStatus } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { channelProviders } from "@/lib/alerts/senders";

export async function getAlertStats() {
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [byStatus, activeByChannel, deliveries, recentFailures] = await Promise.all([
    prisma.alertSubscription.groupBy({ by: ["status"], _count: true }),
    prisma.alertSubscription.groupBy({ by: ["channel"], where: { status: "ACTIVE" }, _count: true }),
    prisma.alertDelivery.groupBy({ by: ["kind", "ok"], where: { sentAt: { gte: weekAgo } }, _count: true }),
    prisma.alertDelivery.findMany({
      where: { ok: false, sentAt: { gte: weekAgo } },
      orderBy: { sentAt: "desc" },
      take: 5,
      select: { id: true, kind: true, provider: true, error: true, sentAt: true },
    }),
  ]);
  const count = (kind: string, ok: boolean) => deliveries.find((d) => d.kind === kind && d.ok === ok)?._count ?? 0;
  return {
    status: Object.fromEntries(byStatus.map((s) => [s.status, s._count])) as Partial<Record<AlertStatus, number>>,
    activeByChannel: Object.fromEntries(activeByChannel.map((c) => [c.channel, c._count])) as Partial<Record<AlertChannel, number>>,
    digestsSent7d: count("digest", true),
    digestsFailed7d: count("digest", false),
    confirmsSent7d: count("confirm", true),
    recentFailures,
    channels: channelProviders(),
  };
}
