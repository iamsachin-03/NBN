import * as cheerio from "cheerio";
import { prisma } from "@/lib/db/prisma";
import { hashContent } from "@/lib/agents/source-review-agent";
import { SITE_URL } from "@/lib/brand";
import {
  isHistoryHeritageRelevant,
  isNorthBiharRelevant,
} from "@/lib/agents/north-bihar";

const FETCH_TIMEOUT_MS = 15000;
const MAX_BODY = 8000;

interface ScrapedItem {
  url: string;
  title: string;
  body: string;
  hash: string;
}

async function fetchHtml(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": `NorthBiharNowBot/1.0 (+${SITE_URL.replace(/\/$/, "")}/bot)`,
        Accept: "text/html,application/xhtml+xml",
      },
      next: { revalidate: 0 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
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

export async function scrapeSource(sourceId: string): Promise<{
  created: number;
  duplicates: number;
  skipped: number;
  errors: string[];
}> {
  const source = await prisma.verifiedSource.findUnique({
    where: { id: sourceId },
  });
  if (!source || !source.isActive) {
    return { created: 0, duplicates: 0, skipped: 0, errors: ["Source not found or inactive"] };
  }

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
    const html = await fetchHtml(targetUrl);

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
