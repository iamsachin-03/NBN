import type { Locale } from "@/i18n/types";
import type { NewsArticle } from "@/lib/types";
import { translateCategory } from "@/i18n";

export function localizedArticleTitle(article: NewsArticle, locale: Locale): string {
  if (locale === "hi" && article.titleHindi) return article.titleHindi;
  return article.title;
}

export function localizedArticleExcerpt(article: NewsArticle, locale: Locale): string {
  if (locale === "hi" && article.excerptHindi) return article.excerptHindi;
  return article.excerpt;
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
