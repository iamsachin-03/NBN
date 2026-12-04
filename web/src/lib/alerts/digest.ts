import type { AlertFrequency, AlertSubscription } from "@prisma/client";
import { SITE_NAME } from "@/lib/brand";
import { prisma } from "@/lib/db/prisma";
import { districtLabel } from "@/lib/geo";
import { senderFor, type AlertMessage } from "@/lib/alerts/senders";
import { unsubscribeLinks, unsubscribeUrl } from "@/lib/alerts/subscriptions";
import { absoluteUrl } from "@/lib/alerts/urls";

const HOUR = 60 * 60 * 1000;
const MAX_STORIES = 8;
const BATCH = 200;
/** Digests go out in the Indian morning; the hourly schedule simply skips outside this window. */
const SEND_WINDOW_IST = { from: 7, to: 11 };

const PERIOD: Record<AlertFrequency, { minGap: number; lookback: number }> = {
  DAILY: { minGap: 20 * HOUR, lookback: 24 * HOUR },
  WEEKLY: { minGap: 6.5 * 24 * HOUR, lookback: 7 * 24 * HOUR },
};

export function istHour(now: Date): number {
  return new Date(now.getTime() + 5.5 * HOUR).getUTCHours();
}

export function isDue(sub: Pick<AlertSubscription, "frequency" | "lastSentAt">, now: Date): boolean {
  return !sub.lastSentAt || now.getTime() - sub.lastSentAt.getTime() >= PERIOD[sub.frequency].minGap;
}

type DigestStory = { slug: string; title: string; titleHindi: string | null; district: string };

export function digestMessage(
  sub: Pick<AlertSubscription, "token" | "districts" | "language" | "frequency">,
  stories: DigestStory[],
  total: number,
): AlertMessage {
  const hi = sub.language !== "en";
  const areas = sub.districts.length
    ? sub.districts.map((d) => districtLabel(d, hi)).join(", ")
    : hi
      ? "उत्तर बिहार"
      : "North Bihar";
  const heading = hi
    ? `${sub.frequency === "WEEKLY" ? "इस हफ़्ते" : "आज"} की खबरें — ${areas}`
    : `${sub.frequency === "WEEKLY" ? "This week" : "Today"} in ${areas}`;
  const lines = stories.map((s) => `• ${(hi && s.titleHindi) || s.title}\n  ${absoluteUrl(`/news/${s.slug}`)}`);
  const more = total > stories.length ? (hi ? `\n…और ${total - stories.length} खबरें: ` : `\n…and ${total - stories.length} more: `) + absoluteUrl("/news") : "";
  const footer = hi ? `\n\nसदस्यता छोड़ें: ${unsubscribeUrl(sub.token)}` : `\n\nUnsubscribe: ${unsubscribeUrl(sub.token)}`;
  return {
    subject: `${SITE_NAME} — ${heading}`,
    text: `${heading}\n\n${lines.join("\n")}${more}${footer}`,
    ...unsubscribeLinks(sub.token),
  };
}

async function storiesFor(sub: AlertSubscription, now: Date) {
  const lookbackStart = new Date(now.getTime() - PERIOD[sub.frequency].lookback);
  const since = sub.lastSentAt && sub.lastSentAt > lookbackStart ? sub.lastSentAt : lookbackStart;
  const where = {
    published: true,
    publishedAt: { gt: since },
    ...(sub.districts.length ? { district: { in: sub.districts } } : {}),
  };
  const [stories, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy: [{ breaking: "desc" }, { publishedAt: "desc" }],
      take: MAX_STORIES,
      select: { slug: true, title: true, titleHindi: true, district: true },
    }),
    prisma.article.count({ where }),
  ]);
  return { stories, total };
}

export type DigestRunSummary = { window: boolean; due: number; sent: number; empty: number; failed: number; noProvider: number };

export async function sendDueDigests(now = new Date(), opts: { ignoreWindow?: boolean } = {}): Promise<DigestRunSummary> {
  const summary: DigestRunSummary = { window: true, due: 0, sent: 0, empty: 0, failed: 0, noProvider: 0 };
  const hour = istHour(now);
  if (!opts.ignoreWindow && (hour < SEND_WINDOW_IST.from || hour >= SEND_WINDOW_IST.to)) return { ...summary, window: false };

  const candidates = await prisma.alertSubscription.findMany({
    where: { status: "ACTIVE" },
    orderBy: [{ lastSentAt: { sort: "asc", nulls: "first" } }],
    take: BATCH,
  });
  for (const sub of candidates.filter((s) => isDue(s, now))) {
    summary.due += 1;
    const sender = senderFor(sub.channel);
    if (!sender) {
      summary.noProvider += 1;
      continue;
    }
    const { stories, total } = await storiesFor(sub, now);
    if (stories.length === 0) {
      summary.empty += 1;
      continue;
    }
    const outcome = await sender.send(sub.address, digestMessage(sub, stories, total), "digest");
    await prisma.alertDelivery.create({
      data: {
        subscriptionId: sub.id,
        kind: "digest",
        articleCount: stories.length,
        ok: outcome.ok,
        provider: outcome.provider,
        error: outcome.ok ? null : outcome.error.slice(0, 500),
      },
    });
    if (outcome.ok) {
      summary.sent += 1;
      await prisma.alertSubscription.update({ where: { id: sub.id }, data: { lastSentAt: now } });
    } else {
      summary.failed += 1;
    }
  }
  return summary;
}
