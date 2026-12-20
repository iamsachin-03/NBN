import type { Locale } from "@/i18n/types";
import type { NewsArticle } from "@/lib/types";
import { translateCategory } from "@/i18n";
import { NEWS_DESK, NEWS_DESK_HINDI } from "@/lib/brand";
import { districtLabel } from "@/lib/geo";

const MIN_EXCERPT_WORDS = 6;
const FEED_SLUG_PREFIX = /^[A-Za-z][A-Za-z0-9 &'-]{2,80}:\s+(?=[\u0900-\u097F])/;

export function localizedArticleTitle(article: NewsArticle, locale: Locale): string {
  if (locale === "hi" && article.titleHindi) return article.titleHindi;
  return article.title;
}

/** Drops the English slug some Hindi feeds put before the dateline ("Katihar Social Audit: कटिहार…"). */
export function stripFeedSlug(text: string): string {
  return text.replace(FEED_SLUG_PREFIX, "");
}

/** Feed excerpts are often a slug plus district ("Katihar Social Audit: कटिहार.") or the headline again. */
export function isUsefulExcerpt(excerpt: string | null | undefined, title: string): boolean {
  const text = stripFeedSlug(excerpt?.trim() ?? "");
  if (text.split(/\s+/).length < MIN_EXCERPT_WORDS) return false;
  return !text.startsWith(title.trim().slice(0, 40));
}

export function localizedArticleExcerpt(article: NewsArticle, locale: Locale): string {
  const excerpt = locale === "hi" && article.excerptHindi ? article.excerptHindi : article.excerpt;
  return isUsefulExcerpt(excerpt, localizedArticleTitle(article, locale)) ? stripFeedSlug(excerpt.trim()) : "";
}

export function localizedDistrict(name: string, locale: Locale): string {
  return districtLabel(name, locale === "hi");
}

export function localizedByline(name: string, locale: Locale): string {
  return locale === "hi" && name === NEWS_DESK ? NEWS_DESK_HINDI : name;
}

export function localizedCategory(category: string, locale: Locale): string {
  return translateCategory(locale, category);
}

export function formatRelativeTime(iso: string, locale: Locale): string {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 0) {
    return locale === "hi" ? "अभी" : "just now";
  }
  const mins = Math.floor(diff / 60000);
  if (mins < 1) {
    return locale === "hi" ? "अभी" : "just now";
  }
  if (mins < 60) {
    return locale === "hi" ? `${mins} मिनट पहले` : `${mins} min ago`;
  }
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) {
    return locale === "hi" ? `${hrs} घंटे पहले` : `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
  }
  const days = Math.floor(hrs / 24);
  if (days < 30) {
    return locale === "hi"
      ? `${days} दिन पहले`
      : `${days} day${days > 1 ? "s" : ""} ago`;
  }
  return formatAbsoluteDateTime(iso, locale);
}

export function formatAbsoluteDateTime(iso: string, locale: Locale): string {
  const d = new Date(iso);
  return d.toLocaleString(locale === "hi" ? "hi-IN" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
