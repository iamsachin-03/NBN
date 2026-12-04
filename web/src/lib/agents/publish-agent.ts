import { prisma } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { reviewIngest, slugify } from "@/lib/agents/source-review-agent";
import { inferDistrict, isCorrespondentIngest, resolveArticleCategory } from "@/lib/agents/north-bihar";
import { loadActiveRules, pickRule } from "@/lib/automation/rules";
import { defaultArticleExpiry } from "@/lib/content-retention";
import type { Prisma, ReviewDecision } from "@prisma/client";

export async function processReviewQueue(): Promise<{
  processed: number;
  autoApproved: number;
  needsHuman: number;
  rejected: number;
  ruleHits: number;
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
  let ruleHits = 0;
  const rules = await loadActiveRules();

  for (const ingest of pending) {
    const result = reviewIngest(ingest.source, ingest);
    const text = `${ingest.rawTitle} ${ingest.rawBody}`;
    const fromCorrespondent = isCorrespondentIngest(ingest.rawUrl, ingest.source.name);
    const draft = fromCorrespondent
      ? await prisma.correspondentDraft.findFirst({ where: { ingestId: ingest.id }, select: { district: true, category: true } })
      : null;
    const district = draft?.district ?? inferDistrict(text);
    const category =
      draft?.category ?? resolveArticleCategory(text, ingest.source.type, ingest.source.targetSection);

    const rule = pickRule(rules, {
      district,
      category,
      score: result.score,
      sourceTrust: ingest.source.trustLevel,
      sourceKind: fromCorrespondent ? "correspondent" : "agent",
    });
    if (rule) {
      ruleHits++;
      const ruled = rule.action === "AUTO_PUBLISH" ? "AUTO_APPROVED" : rule.action === "QUEUE" ? "NEEDS_HUMAN" : "REJECTED";
      // Correspondent reports always need an editor, whatever the rule says.
      result.decision = fromCorrespondent && ruled === "AUTO_APPROVED" ? "NEEDS_HUMAN" : ruled;
      result.notes.push(`Rule "${rule.name}" → ${result.decision}`);
    }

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
          ruleId: rule?.id,
          reviewedAt: decision !== "NEEDS_HUMAN" ? new Date() : null,
        },
      }),
      prisma.scrapedIngest.update({
        where: { id: ingest.id },
        data: { status, district, category },
      }),
      ...(rule
        ? [prisma.automationRule.update({ where: { id: rule.id }, data: { hits: { increment: 1 }, lastHitAt: new Date() } })]
        : []),
    ]);
  }

  return {
    processed: pending.length,
    autoApproved,
    needsHuman,
    rejected,
    ruleHits,
  };
}

const PUBLISH_BATCH = 25;
const PUBLISH_MAX_PER_RUN = 200;

/** Publishes every approved ingest (oldest first), in batches, up to a per-run ceiling. */
export async function publishApprovedIngests(): Promise<number> {
  let published = 0;
  while (published < PUBLISH_MAX_PER_RUN) {
    const batch = await publishBatch(Math.min(PUBLISH_BATCH, PUBLISH_MAX_PER_RUN - published));
    if (batch === 0) break;
    published += batch;
  }
  return published;
}

async function publishBatch(take: number): Promise<number> {
  const approved = await prisma.scrapedIngest.findMany({
    where: { status: "APPROVED", articleId: null },
    include: { source: true, review: true },
    orderBy: { scrapedAt: "asc" },
    take,
  });

  let published = 0;

  for (const ingest of approved) {
    try {
      if (await publishIngest(ingest)) published++;
    } catch (e) {
      // Hand a failing item to an editor rather than letting it block every later run.
      console.error(`[publish] ${ingest.id} failed`, e);
      await prisma.scrapedIngest.update({ where: { id: ingest.id }, data: { status: "PENDING_REVIEW" } });
    }
  }

  if (published > 0) {
    await invalidateArticleCache();
  }

  return published;
}

type ApprovedIngest = Prisma.ScrapedIngestGetPayload<{ include: { source: true; review: true } }>;

async function publishIngest(ingest: ApprovedIngest): Promise<boolean> {
  const slugBase = slugify(ingest.rawTitle);
  const slug = `${slugBase}-${Date.now().toString(36)}`;

  const draft = await prisma.correspondentDraft.findFirst({
    where: { ingestId: ingest.id },
    include: { author: true },
  });

  const district =
    draft?.district ?? ingest.district ?? inferDistrict(ingest.rawTitle + " " + ingest.rawBody);
  const category =
    draft?.category ??
    ingest.category ??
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
  return Boolean(article);
}
