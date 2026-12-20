import * as cheerio from "cheerio";
import type { VerifiedSource } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { hashContent } from "@/lib/agents/source-review-agent";
import { fetchText } from "@/lib/agents/http";
import { findAdapter } from "@/lib/agents/source-adapters";
import {
  CORRESPONDENT_SOURCE_NAME,
  inferDistrict,
  isHistoryHeritageRelevant,
  isNorthBiharRelevant,
  NORTH_BIHAR_DISTRICTS,
} from "@/lib/agents/north-bihar";
import { lookupPublisher } from "@/lib/newsroom/publishers";
import { attachCitation, findClusterLead, promoteLead } from "@/lib/newsroom/cluster";
import { canonicalUrl, hasSubstantiveBody, stripPublisherSuffix, titleKeyOf } from "@/lib/newsroom/text";

const MAX_BODY = 8000;
const FEED_ITEMS = 15;
const MAX_ITEM_AGE_HOURS = 72;

interface ScrapedItem {
  url: string;
  title: string;
  body: string;
}

async function fetchHtml(url: string, opts?: { accept?: string; warmup?: string }): Promise<string> {
  return (await fetchText(url, opts)).text;
}

function isAllowedSourceUrl(url: string, domains: string[]): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    return domains.some((domain) => {
      const normalized = domain.toLowerCase().replace(/^\./, "");
      return parsed.hostname.toLowerCase() === normalized || parsed.hostname.toLowerCase().endsWith(`.${normalized}`);
    });
  } catch {
    return false;
  }
}

/** "Read also" teasers link other stories; left in, they leak those headlines into this story's text. */
const FEED_BOILERPLATE = /^\s*(?:(?:ये|यह|इसे|इन्हें) भी पढ़ें|पढ़ें यह भी|also read|read also|read more)(?=[\s:-]|$)|appeared first on/iu;

export function cleanFeedText(value: string): string {
  const $ = cheerio.load(value);
  $("p, li")
    .filter((_, el) => FEED_BOILERPLATE.test($(el).text()))
    .remove();
  $("p, li, br, div, h1, h2, h3, h4").after(" ");
  return $.root().text().replace(/\s+/g, " ").trim();
}

function parseHtml(url: string, html: string): ScrapedItem | null {
  const $ = cheerio.load(html);
  $("script, style, nav, footer, iframe").remove();

  const title =
    $("meta[property='og:title']").attr("content")?.trim() ||
    $("h1").first().text().trim() ||
    $("title").text().trim();

  const paragraphs = $("article p, main p, .content p, p")
    .map((_, el) => $(el).text().trim())
    .get()
    .filter((t) => t.length > 40);

  const body = paragraphs.slice(0, 12).join("\n\n").slice(0, MAX_BODY);

  if (!title || body.length < 80) return null;

  return { url, title, body };
}

type ScrapeResult = { created: number; duplicates: number; skipped: number; errors: string[] };

export async function scrapeSource(sourceId: string): Promise<ScrapeResult> {
  const source = await prisma.verifiedSource.findUnique({
    where: { id: sourceId },
  });
  if (!source || !source.isActive) {
    return { created: 0, duplicates: 0, skipped: 0, errors: ["Source not found or inactive"] };
  }
  // Field reports arrive through /correspondent, not by scraping our own site.
  if (source.name === CORRESPONDENT_SOURCE_NAME) {
    return { created: 0, duplicates: 0, skipped: 0, errors: [] };
  }

  const result = await scrapeActiveSource(source);
  const now = new Date();
  await prisma.verifiedSource.update({
    where: { id: source.id },
    data: result.errors.length
      ? { lastFetchedAt: now, lastFetchError: result.errors.join("; ").slice(0, 500), failureStreak: { increment: 1 } }
      : { lastFetchedAt: now, lastFetchOkAt: now, lastFetchError: null, failureStreak: 0 },
  });
  return result;
}

async function scrapeActiveSource(source: VerifiedSource): Promise<ScrapeResult> {

  const isGovSource = source.trustLevel === "TIER_1_GOV";
  const errors: string[] = [];
  let created = 0;
  let duplicates = 0;
  let skipped = 0;

  const targetUrl = source.rssUrl
    ? source.rssUrl
    : new URL(source.scrapePath ?? "/", source.baseUrl).toString();

  if (!isAllowedSourceUrl(targetUrl, source.domainAllowlist)) {
    return { created: 0, duplicates: 0, skipped: 0, errors: ["Feed URL is outside this source's allowlist"] };
  }

  try {
    const adapter = source.rssUrl ? undefined : findAdapter(targetUrl);
    const html = await fetchHtml(targetUrl, {
      accept: source.rssUrl ? "application/rss+xml,application/atom+xml,text/xml,text/html" : undefined,
      warmup: adapter?.warmup,
    });

    if (source.rssUrl && (html.includes("<rss") || html.includes("<feed"))) {
      const $ = cheerio.load(html, { xmlMode: true });
      const itemEls = $("item, entry").slice(0, FEED_ITEMS).toArray();
      const now = Date.now();

      for (const el of itemEls) {
        const link =
          $(el).find("link").attr("href") ||
          $(el).find("link").text().trim() ||
          "";
        const publisher = $(el).find("source").text().trim() || null;
        let title = stripPublisherSuffix(cleanFeedText($(el).find("title").text()), publisher);
        let body = cleanFeedText(
          $(el).find("content\\:encoded").text() || $(el).find("description").text() || $(el).find("content").text()
        ).slice(0, MAX_BODY);
        if (!link || !title) continue;

        const dateText = $(el).find("pubDate").text() || $(el).find("published").text() || $(el).find("updated").text();
        const publishedAt = dateText ? new Date(dateText) : null;
        const validDate = publishedAt && !Number.isNaN(publishedAt.getTime()) ? publishedAt : null;
        if (validDate && now - validDate.getTime() > MAX_ITEM_AGE_HOURS * 3_600_000) {
          skipped++;
          continue;
        }

        // Google News links are redirects; fetching them returns Google's page, not the story.
        const isRedirect = new URL(link).hostname.endsWith("news.google.com");
        if (body.length < 100 && !isRedirect && isAllowedSourceUrl(link, source.domainAllowlist)) {
          try {
            const articleHtml = await fetchHtml(link);
            const parsed = parseHtml(link, articleHtml);
            if (parsed) {
              title = parsed.title;
              body = parsed.body;
            }
          } catch {
            /* keep RSS snippet */
          }
        }

        const r = await persistIngest(source, { url: link, title, body, publisher, publishedAt: validDate }, isGovSource);
        if (r === "created") created++;
        else if (r === "duplicate") duplicates++;
        else if (r === "skipped") skipped++;
      }
    } else if (adapter) {
      const items = adapter.extract(html, targetUrl, new Date());
      for (const item of items) {
        const r = await persistIngest(source, item, isGovSource && !adapter.requireRelevance);
        if (r === "created") created++;
        else if (r === "duplicate") duplicates++;
        else if (r === "skipped") skipped++;
      }
    } else {
      const item = parseHtml(targetUrl, html);
      if (item) {
        const r = await persistIngest(source, item, isGovSource);
        if (r === "created") created++;
        else if (r === "duplicate") duplicates++;
        else if (r === "skipped") skipped++;
      } else {
        errors.push("Could not extract content from page");
      }
    }
  } catch (e) {
    errors.push(e instanceof Error ? e.message : "Scrape failed");
  }

  return { created, duplicates, skipped, errors };
}

type IncomingItem = { url: string; title: string; body: string; publisher?: string | null; publishedAt?: Date | null };

/** A district named in the text wins; otherwise a district-desk feed files the story under its own district. */
function districtFor(source: VerifiedSource, text: string): string {
  const inferred = inferDistrict(text);
  const named = (NORTH_BIHAR_DISTRICTS as readonly string[]).includes(inferred);
  return named || !source.district ? inferred : source.district;
}

/**
 * Stores one item unless it is irrelevant, from a non-news outlet, or already known. A report of an event
 * we already have joins that event's cluster as corroboration instead of becoming a second story.
 */
async function persistIngest(
  source: VerifiedSource,
  item: IncomingItem,
  skipRelevanceCheck = false
): Promise<"created" | "duplicate" | "skipped" | "error"> {
  const text = `${item.title} ${item.body}`;
  if (!skipRelevanceCheck && !source.district) {
    const relevant =
      source.targetSection === "HISTORY" ? isHistoryHeritageRelevant(text) : isNorthBiharRelevant(text, 0.12);
    if (!relevant) return "skipped";
  }

  const publisher = item.publisher ?? (lookupPublisher(source.name).known ? lookupPublisher(source.name).name : source.name);
  if (lookupPublisher(publisher).blocked) return "skipped";

  const url = canonicalUrl(item.url);
  const hash = hashContent(url, item.title, item.body);
  const existing = await prisma.scrapedIngest.findFirst({
    where: { OR: [{ rawHtmlHash: hash }, { rawUrl: { in: [url, item.url] } }] },
    select: { id: true },
  });
  if (existing) return "duplicate";

  const district = districtFor(source, text);
  const titleKey = titleKeyOf(item.title);
  const hasFullText = hasSubstantiveBody(item.title, item.body);
  const lead = await findClusterLead(titleKey, district);
  if (lead && lead.status !== "PUBLISHED" && !lead.hasFullText && hasFullText) {
    const created = await createIngest(source, item, { url, hash, publisher, district, titleKey, hasFullText });
    await promoteLead(lead.id, created.id);
    return "created";
  }
  if (lead) {
    await createIngest(source, item, {
      url, hash, publisher, district, titleKey, hasFullText, clusterLeadId: lead.id, articleId: lead.articleId, status: "DUPLICATE",
    });
    if (lead.articleId) await attachCitation(lead.articleId, { publisher, url, title: item.title });
    return "duplicate";
  }
  await createIngest(source, item, { url, hash, publisher, district, titleKey, hasFullText });
  return "created";
}

function createIngest(
  source: VerifiedSource,
  item: IncomingItem,
  fields: {
    url: string;
    hash: string;
    publisher: string;
    district: string;
    titleKey: string;
    hasFullText: boolean;
    clusterLeadId?: string;
    articleId?: string | null;
    status?: "DUPLICATE";
  }
) {
  return prisma.scrapedIngest.create({
    data: {
      sourceId: source.id,
      rawUrl: fields.url,
      rawTitle: item.title,
      rawBody: item.body,
      rawHtmlHash: fields.hash,
      publisher: fields.publisher,
      publishedAt: item.publishedAt ?? null,
      district: fields.district,
      titleKey: fields.titleKey,
      hasFullText: fields.hasFullText,
      clusterLeadId: fields.clusterLeadId ?? null,
      articleId: fields.articleId ?? null,
      status: fields.status ?? "RAW",
    },
  });
}

export async function scrapeAllActiveSources(): Promise<{
  sources: number;
  created: number;
  duplicates: number;
  skipped: number;
  errors: string[];
}> {
  const sources = await prisma.verifiedSource.findMany({
    where: { isActive: true },
  });

  let created = 0;
  let duplicates = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const source of sources) {
    const result = await scrapeSource(source.id);
    created += result.created;
    duplicates += result.duplicates;
    skipped += result.skipped;
    errors.push(...result.errors.map((e) => `${source.name}: ${e}`));
  }

  return { sources: sources.length, created, duplicates, skipped, errors };
}

export async function scrapeHistorySources(): Promise<{
  sources: number;
  created: number;
  duplicates: number;
  skipped: number;
  errors: string[];
}> {
  const sources = await prisma.verifiedSource.findMany({
    where: { isActive: true, targetSection: "HISTORY" },
  });

  let created = 0;
  let duplicates = 0;
  let skipped = 0;
  const errors: string[] = [];

  for (const source of sources) {
    const result = await scrapeSource(source.id);
    created += result.created;
    duplicates += result.duplicates;
    skipped += result.skipped;
    errors.push(...result.errors.map((e) => `${source.name}: ${e}`));
  }

  return { sources: sources.length, created, duplicates, skipped, errors };
}
