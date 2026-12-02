import { prisma } from "@/lib/db/prisma";
import { hashContent } from "@/lib/agents/source-review-agent";
import {
  CORRESPONDENT_SOURCE_NAME,
  inferCategory,
  inferDistrict,
  scoreNorthBiharRelevance,
} from "@/lib/agents/north-bihar";

import { SITE_DOMAIN, SITE_URL } from "@/lib/brand";

const CORRESPONDENT_BASE_URL = SITE_URL.replace(/\/$/, "");

export async function getCorrespondentSourceId(): Promise<string> {
  const existing = await prisma.verifiedSource.findFirst({
    where: { name: CORRESPONDENT_SOURCE_NAME },
  });
  if (existing) return existing.id;

  const admin = await prisma.user.findFirst({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
  });

  const source = await prisma.verifiedSource.create({
    data: {
      name: CORRESPONDENT_SOURCE_NAME,
      baseUrl: CORRESPONDENT_BASE_URL,
      type: "NEWS_AGENCY",
      trustLevel: "TIER_2_INSTITUTE",
      domainAllowlist: [SITE_DOMAIN, "localhost"],
      isActive: true,
      verifiedAt: new Date(),
      verifiedById: admin?.id,
    },
  });
  return source.id;
}

/**
 * Correspondent Agent — processes field drafts from correspondents:
 * enriches district/category, validates North Bihar relevance, routes to review pipeline.
 */
export async function runCorrespondentAgent(): Promise<{
  processed: number;
  queued: number;
  rejected: number;
  errors: string[];
}> {
  const drafts = await prisma.correspondentDraft.findMany({
    where: { status: "SUBMITTED" },
    include: { author: true },
    take: 30,
    orderBy: { createdAt: "asc" },
  });

  const sourceId = await getCorrespondentSourceId();
  let queued = 0;
  let rejected = 0;
  const errors: string[] = [];

  for (const draft of drafts) {
    try {
      await prisma.correspondentDraft.update({
        where: { id: draft.id },
        data: { status: "PROCESSING" },
      });

      const text = `${draft.title} ${draft.body}`;
      const relevance = scoreNorthBiharRelevance(text);

      if (relevance.score < 0.12) {
        await prisma.correspondentDraft.update({
          where: { id: draft.id },
          data: {
            status: "REJECTED",
            agentNotes: `Rejected: low North Bihar relevance (${relevance.score.toFixed(2)}). Matches: ${relevance.matches.join(", ") || "none"}`,
          },
        });
        rejected++;
        continue;
      }

      const district = draft.district ?? inferDistrict(text);
      const category = draft.category ?? inferCategory(text);
      const rawUrl = `${CORRESPONDENT_BASE_URL}/correspondent/${draft.id}`;
      const hash = hashContent(rawUrl, draft.title, draft.body);

      const existing = await prisma.scrapedIngest.findFirst({
        where: { rawHtmlHash: hash },
      });
      if (existing) {
        await prisma.correspondentDraft.update({
          where: { id: draft.id },
          data: {
            status: "IN_REVIEW",
            ingestId: existing.id,
            district,
            category,
            agentNotes: "Linked to existing ingest (duplicate content).",
          },
        });
        queued++;
        continue;
      }

      const ingest = await prisma.scrapedIngest.create({
        data: {
          sourceId,
          rawUrl,
          rawTitle: draft.title,
          rawBody: draft.body,
          rawHtmlHash: hash,
          status: "RAW",
        },
      });

      await prisma.correspondentDraft.update({
        where: { id: draft.id },
        data: {
          status: "IN_REVIEW",
          ingestId: ingest.id,
          district,
          category,
          agentNotes: [
            `Correspondent: ${draft.author.name ?? draft.author.email ?? draft.authorId}`,
            `District: ${district}, Category: ${category}`,
            `North Bihar relevance: ${relevance.score.toFixed(2)} (${relevance.matches.slice(0, 5).join(", ")})`,
            "Awaiting Review Agent + editor sign-off.",
          ].join("\n"),
        },
      });
      queued++;
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Processing failed";
      errors.push(`${draft.id}: ${msg}`);
      await prisma.correspondentDraft.update({
        where: { id: draft.id },
        data: { status: "SUBMITTED" },
      });
    }
  }

  return {
    processed: drafts.length,
    queued,
    rejected,
    errors,
  };
}

export async function logCorrespondentRun(
  result: Awaited<ReturnType<typeof runCorrespondentAgent>>
) {
  await prisma.agentRunLog.create({
    data: {
      agentType: "correspondent_agent",
      status: result.errors.length ? "SUCCESS" : "SUCCESS",
      summary: JSON.stringify(result),
      endedAt: new Date(),
    },
  });
}
