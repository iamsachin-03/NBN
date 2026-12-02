import { prisma } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { reviewIngest, slugify } from "@/lib/agents/source-review-agent";
import { inferDistrict, resolveArticleCategory } from "@/lib/agents/north-bihar";
import { defaultArticleExpiry } from "@/lib/content-retention";
import type { ReviewDecision } from "@prisma/client";

export async function processReviewQueue(): Promise<{
  processed: number;
  autoApproved: number;
  needsHuman: number;
  rejected: number;
}> {
  const pending = await prisma.scrapedIngest.findMany({
    where: { status: "RAW" },
    include: { source: true },
    take: 50,
    orderBy: { scrapedAt: "asc" },
  });

  let autoApproved = 0;
  let needsHuman = 0;
  let rejected = 0;

  for (const ingest of pending) {
    const result = reviewIngest(ingest.source, ingest);

    let decision: ReviewDecision;
    let status: "PENDING_REVIEW" | "APPROVED" | "REJECTED";

    switch (result.decision) {
      case "AUTO_APPROVED":
        decision = "AUTO_APPROVED";
        status = "APPROVED";
        autoApproved++;
        break;
      case "NEEDS_HUMAN":
        decision = "NEEDS_HUMAN";
        status = "PENDING_REVIEW";
        needsHuman++;
        break;
      default:
        decision = "REJECTED";
        status = "REJECTED";
        rejected++;
    }

    await prisma.$transaction([
      prisma.contentReview.create({
        data: {
          ingestId: ingest.id,
          agentScore: result.score,
          agentNotes: result.notes.join("\n"),
          decision,
          reviewedAt: decision !== "NEEDS_HUMAN" ? new Date() : null,
        },
      }),
      prisma.scrapedIngest.update({
        where: { id: ingest.id },
        data: { status },
      }),
    ]);
  }

  return {
    processed: pending.length,
    autoApproved,
    needsHuman,
    rejected,
  };
}

export async function publishApprovedIngests(): Promise<number> {
  const approved = await prisma.scrapedIngest.findMany({
    where: { status: "APPROVED", articleId: null },
    include: { source: true, review: true },
    take: 20,
  });

  let published = 0;

  for (const ingest of approved) {
    const slugBase = slugify(ingest.rawTitle);
    const slug = `${slugBase}-${Date.now().toString(36)}`;

    const draft = await prisma.correspondentDraft.findFirst({
      where: { ingestId: ingest.id },
      include: { author: true },
    });

    const district =
      draft?.district ?? inferDistrict(ingest.rawTitle + ingest.rawBody);
    const category =
      draft?.category ??
      resolveArticleCategory(
        ingest.rawTitle + " " + ingest.rawBody,
        ingest.source.type,
        ingest.source.targetSection
      );

    const article = await prisma.$transaction(async (tx) => {
      const a = await tx.article.create({
        data: {
          slug,
          title: ingest.rawTitle,
          titleHindi: draft?.titleHindi,
          excerpt: ingest.rawBody.slice(0, 280),
          body: ingest.rawBody,
          district,
          category,
          verified: true,
          published: true,
          publishedAt: new Date(),
          sourceUrl: ingest.rawUrl,
          expiresAt: defaultArticleExpiry(),
          sourceId: ingest.sourceId,
          correspondentId: draft?.authorId,
          currentVersion: 1,
        },
      });

      await tx.articleVersion.create({
        data: {
          articleId: a.id,
          version: 1,
          title: a.title,
          excerpt: a.excerpt,
          body: a.body,
          district: a.district,
          category: a.category,
          snapshot: {
            title: a.title,
            excerpt: a.excerpt,
            body: a.body,
            district: a.district,
            category: a.category,
            sourceId: ingest.sourceId,
          },
          changeNote: "Initial publish from scraper agent",
        },
      });

      await tx.scrapedIngest.update({
        where: { id: ingest.id },
        data: { status: "PUBLISHED", articleId: a.id },
      });

      if (draft) {
        await tx.correspondentDraft.update({
          where: { id: draft.id },
          data: { status: "PUBLISHED" },
        });
      }

      return a;
    });

    if (article) published++;
  }

  if (published > 0) {
    await invalidateArticleCache();
  }

  return published;
}
