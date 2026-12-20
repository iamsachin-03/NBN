import { prisma } from "@/lib/db/prisma";
import { invalidateArticleCache } from "@/lib/cache/articles";
import { reviewIngest, slugify } from "@/lib/agents/source-review-agent";
import { needsEditorEvenIfOfficial } from "@/lib/newsroom/sensitivity";
import { inferDistrict, isCorrespondentIngest, resolveArticleCategory } from "@/lib/agents/north-bihar";
import { loadActiveRules, pickRule } from "@/lib/automation/rules";
import { defaultArticleExpiry } from "@/lib/content-retention";
import { buildBrief, excerptOf } from "@/lib/newsroom/brief";
import { isVerifiedLevel, mergeCitations, verificationFor } from "@/lib/newsroom/citations";
import { draftFormats } from "@/lib/newsroom/formats";
import { distinctPublishers, lookupPublisher } from "@/lib/newsroom/publishers";
import { Prisma, type ReviewDecision } from "@prisma/client";
import { SITE_NAME } from "@/lib/brand";

/** Unreviewed items stop waiting after this; the safe default is not publishing. */
export const REVIEW_WINDOW_HOURS = 24;
const REVIEW_BATCH = 200;

async function corroboratorsOf(ingestId: string, publisher: string | null): Promise<number> {
  const members = await prisma.scrapedIngest.findMany({ where: { clusterLeadId: ingestId }, select: { publisher: true } });
  const own = distinctPublishers([publisher])[0];
  return distinctPublishers(members.map((m) => m.publisher)).filter((p) => p !== own).length;
}

export async function processReviewQueue(): Promise<{
  processed: number;
  autoApproved: number;
  needsHuman: number;
  held: number;
  rejected: number;
  ruleHits: number;
  expired: number;
}> {
  const expired = await expireStaleReviews();
  const pending = await prisma.scrapedIngest.findMany({
    where: { status: "RAW" },
    include: { source: true },
    take: REVIEW_BATCH,
    orderBy: { scrapedAt: "asc" },
  });

  let autoApproved = 0;
  let needsHuman = 0;
  let held = 0;
  let rejected = 0;
  let ruleHits = 0;
  const rules = await loadActiveRules();

  for (const ingest of pending) {
    const text = `${ingest.rawTitle} ${ingest.rawBody}`;
    const fromCorrespondent = isCorrespondentIngest(ingest.rawUrl, ingest.source.name);
    const draft = fromCorrespondent
      ? await prisma.correspondentDraft.findFirst({ where: { ingestId: ingest.id }, select: { district: true, category: true } })
      : null;
    const district = draft?.district ?? ingest.district ?? inferDistrict(text);
    const category =
      draft?.category ?? resolveArticleCategory(text, ingest.source.type, ingest.source.targetSection);
    const result = reviewIngest(ingest.source, ingest, {
      publisher: ingest.publisher,
      corroborators: await corroboratorsOf(ingest.id, ingest.publisher),
      hasFullText: ingest.titleKey == null ? undefined : ingest.hasFullText,
      district,
    });

    const rule =
      result.decision === "HELD"
        ? null
        : pickRule(rules, {
            district,
            category,
            score: result.score,
            sourceTrust: ingest.source.trustLevel,
            sourceKind: fromCorrespondent ? "correspondent" : "agent",
          });
    if (rule) {
      ruleHits++;
      const ruled = rule.action === "AUTO_PUBLISH" ? "AUTO_APPROVED" : rule.action === "QUEUE" ? "NEEDS_HUMAN" : "REJECTED";
      // Correspondent reports and sensitive stories always need an editor, whatever the rule says.
      const protectedItem =
        fromCorrespondent ||
        needsEditorEvenIfOfficial(result.sensitive) ||
        (result.sensitive.length > 0 && ingest.source.trustLevel !== "TIER_1_GOV");
      result.decision = protectedItem && ruled === "AUTO_APPROVED" ? "NEEDS_HUMAN" : ruled;
      if (result.decision === "NEEDS_HUMAN" && !result.holdReason) result.holdReason = `Rule "${rule.name}"`;
      result.notes.push(`Rule "${rule.name}" → ${result.decision}`);
    }

    let decision: ReviewDecision;
    let status: "PENDING_REVIEW" | "APPROVED" | "REJECTED" | "HELD";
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
      case "HELD":
        decision = "PENDING";
        status = "HELD";
        held++;
        break;
      case "REJECTED":
        decision = "REJECTED";
        status = "REJECTED";
        rejected++;
        break;
      default: {
        const unhandled: never = result.decision;
        throw new Error(`Unknown decision ${unhandled}`);
      }
    }

    const now = new Date();
    await prisma.$transaction([
      prisma.contentReview.create({
        data: {
          ingestId: ingest.id,
          agentScore: result.score,
          agentNotes: result.notes.join("\n"),
          factors: result.factors as Prisma.InputJsonValue,
          holdReason: result.holdReason,
          priority: result.priority,
          decision,
          ruleId: rule?.id,
          reviewedAt: decision === "AUTO_APPROVED" || decision === "REJECTED" ? now : null,
          expiresAt: decision === "NEEDS_HUMAN" ? new Date(now.getTime() + REVIEW_WINDOW_HOURS * 3_600_000) : null,
        },
      }),
      prisma.scrapedIngest.update({
        where: { id: ingest.id },
        data: { status, district, category },
      }),
      ...(rule
        ? [prisma.automationRule.update({ where: { id: rule.id }, data: { hits: { increment: 1 }, lastHitAt: now } })]
        : []),
    ]);
  }

  return { processed: pending.length, autoApproved, needsHuman, held, rejected, ruleHits, expired };
}

/** Queue items nobody reviewed in time are retired unpublished, so the desk never inherits a backlog. */
export async function expireStaleReviews(now = new Date()): Promise<number> {
  const stale = await prisma.contentReview.findMany({
    where: { decision: "NEEDS_HUMAN", expiresAt: { lte: now }, ingest: { status: "PENDING_REVIEW" } },
    select: { ingestId: true },
  });
  if (stale.length === 0) return 0;
  const ids = stale.map((r) => r.ingestId);
  await prisma.$transaction([
    prisma.scrapedIngest.updateMany({ where: { id: { in: ids } }, data: { status: "EXPIRED" } }),
    prisma.contentReview.updateMany({
      where: { ingestId: { in: ids } },
      data: { rejectReason: "Not reviewed in time", reviewedAt: now, claimedById: null, claimedAt: null },
    }),
  ]);
  return ids.length;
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

  const members = await prisma.scrapedIngest.findMany({
    where: { clusterLeadId: ingest.id },
    select: { id: true, publisher: true, rawUrl: true, rawTitle: true },
    orderBy: { scrapedAt: "asc" },
  });
  const ownPublisher = ingest.publisher ?? ingest.source.name;
  const citations = mergeCitations(
    [{ publisher: ownPublisher, url: ingest.rawUrl, title: ingest.rawTitle }],
    members.map((m) => ({ publisher: m.publisher ?? ownPublisher, url: m.rawUrl, title: m.rawTitle }))
  );
  const official = ingest.source.trustLevel === "TIER_1_GOV";
  const verification = verificationFor(
    ingest.review?.decision === "MANUAL_APPROVED" ? "EDITOR_VERIFIED" : official ? "OFFICIAL_SOURCE" : "SINGLE_SOURCE",
    citations
  );

  // Official releases and our own correspondents run in full; outlets' reporting runs as our brief plus a link.
  const ownText = official || Boolean(draft);
  const brief = buildBrief(ingest.rawTitle, ingest.rawBody);
  const body = ownText ? ingest.rawBody : brief || ingest.rawBody || ingest.rawTitle;
  const excerpt = excerptOf(ownText ? ingest.rawBody : brief, ingest.rawBody || ingest.rawTitle);
  const formats = await draftFormats({
    title: ingest.rawTitle,
    sourceText: ingest.rawBody,
    brief: body,
    district,
    category,
    publisher: lookupPublisher(ownPublisher).name || ownPublisher,
  });

  const article = await prisma.$transaction(async (tx) => {
    const a = await tx.article.create({
      data: {
        slug,
        title: ingest.rawTitle,
        titleHindi: draft?.titleHindi,
        excerpt,
        body,
        district,
        category,
        verification,
        verified: isVerifiedLevel(verification),
        citations: citations as Prisma.InputJsonValue,
        formats: formats as Prisma.InputJsonValue,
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
          verification,
        },
        changeNote: "Initial publish from scraper agent",
      },
    });

    await tx.scrapedIngest.update({
      where: { id: ingest.id },
      data: { status: "PUBLISHED", articleId: a.id },
    });
    if (members.length) {
      await tx.scrapedIngest.updateMany({ where: { id: { in: members.map((m) => m.id) } }, data: { articleId: a.id } });
    }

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

const FORMAT_BACKFILL_BATCH = 100;

const formatsInclude = {
  source: { select: { name: true } },
  ingests: { where: { status: "PUBLISHED" }, select: { rawBody: true, publisher: true }, take: 1 },
} satisfies Prisma.ArticleInclude;

async function writeFormats(a: Prisma.ArticleGetPayload<{ include: typeof formatsInclude }>): Promise<void> {
  const lead = a.ingests[0];
  const publisher = lead?.publisher ?? a.source?.name ?? SITE_NAME;
  const formats = await draftFormats({
    title: a.title,
    sourceText: lead?.rawBody || a.body,
    brief: a.body,
    district: a.district,
    category: a.category,
    publisher: lookupPublisher(publisher).name || publisher,
  });
  await prisma.article.update({ where: { id: a.id }, data: { formats: formats as Prisma.InputJsonValue } });
}

/** Rebuilds one story's formats, e.g. after an editor changes its headline. */
export async function refreshFormats(articleId: string): Promise<void> {
  const article = await prisma.article.findUnique({ where: { id: articleId }, include: formatsInclude });
  if (article) await writeFormats(article);
}

/** Generates reader formats for live stories published before formats existed. */
export async function fillMissingFormats(): Promise<number> {
  const articles = await prisma.article.findMany({
    where: { published: true, formats: { equals: Prisma.DbNull } },
    include: formatsInclude,
    take: FORMAT_BACKFILL_BATCH,
  });
  for (const a of articles) await writeFormats(a);
  return articles.length;
}
