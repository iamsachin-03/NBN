import * as cheerio from "cheerio";
import type { VerifiedSource } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { hashContent } from "@/lib/agents/source-review-agent";
import { fetchText } from "@/lib/agents/http";
import { findAdapter } from "@/lib/agents/source-adapters";
import {
  CORRESPONDENT_SOURCE_NAME,
  isHistoryHeritageRelevant,
  isNorthBiharRelevant,
} from "@/lib/agents/north-bihar";

const MAX_BODY = 8000;

interface ScrapedItem {
  url: string;
  title: string;
  body: string;
  hash: string;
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

function cleanFeedText(value: string): string {
  return cheerio.load(value).text().replace(/\s+/g, " ").trim();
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

  const hash = hashContent(url, title, body);
  return { url, title, body, hash };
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
      const itemEls = $("item, entry").slice(0, 10).toArray();

      for (const el of itemEls) {
        const link =
          $(el).find("link").attr("href") ||
          $(el).find("link").text().trim() ||
          "";
        let title = cleanFeedText($(el).find("title").text());
        let body =
          cleanFeedText($(el).find("description").text() || $(el).find("content").text()).slice(0, MAX_BODY);
        if (!link || !title) continue;

        if (body.length < 100 && isAllowedSourceUrl(link, source.domainAllowlist)) {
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

        const hash = hashContent(link, title, body);
        const r = await persistIngest(
          source.id,
          link,
          title,
          body,
          hash,
          isGovSource,
          source.targetSection === "HISTORY"
        );
        if (r === "created") created++;
        else if (r === "duplicate") duplicates++;
        else if (r === "skipped") skipped++;
      }
    } else if (adapter) {
      const items = adapter.extract(html, targetUrl, new Date());
      for (const item of items) {
        const r = await persistIngest(
          source.id,
          item.url,
          item.title,
          item.body,
          hashContent(item.url, item.title, item.body),
          isGovSource && !adapter.requireRelevance,
          source.targetSection === "HISTORY"
        );
        if (r === "created") created++;
        else if (r === "duplicate") duplicates++;
        else if (r === "skipped") skipped++;
      }
    } else {
      const item = parseHtml(targetUrl, html);
      if (item) {
        const r = await persistIngest(
          source.id,
          item.url,
          item.title,
          item.body,
          item.hash,
          isGovSource,
          source.targetSection === "HISTORY"
        );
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

const TITLE_DEDUPE_DAYS = 14;

/** Letters, marks and digits only, so "‘X, Y’" and "X Y" match — official tables repeat releases. */
export function titleKey(title: string): string {
  return title.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "");
}

async function hasRecentSameTitle(title: string): Promise<boolean> {
  const key = titleKey(title);
  if (key.length < 16) return false;
  const since = new Date(Date.now() - TITLE_DEDUPE_DAYS * 24 * 60 * 60 * 1000);
  const recent = await prisma.scrapedIngest.findMany({
    where: { scrapedAt: { gte: since } },
    select: { rawTitle: true },
  });
  return recent.some((r) => titleKey(r.rawTitle) === key);
}

async function persistIngest(
  sourceId: string,
  url: string,
  title: string,
  body: string,
  hash: string,
  skipRelevanceCheck = false,
  historySource = false
): Promise<"created" | "duplicate" | "skipped" | "error"> {
  if (!skipRelevanceCheck) {
    const relevant = historySource
      ? isHistoryHeritageRelevant(`${title} ${body}`)
      : isNorthBiharRelevant(`${title} ${body}`, 0.12);
    if (!relevant) return "skipped";
  }

  const existing = await prisma.scrapedIngest.findFirst({
    where: { rawHtmlHash: hash },
  });
  if (existing) return "duplicate";
  if (await hasRecentSameTitle(title)) return "duplicate";

  await prisma.scrapedIngest.create({
    data: {
      sourceId,
      rawUrl: url,
      rawTitle: title,
      rawBody: body,
      rawHtmlHash: hash,
      status: "RAW",
    },
  });
  return "created";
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
