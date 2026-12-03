import { SITE_URL } from "@/lib/brand";
import {
  adTiers,
  articles,
  breakingHeadlines,
  breakingHeadlinesEn,
  courses,
  culturePillars,
  cultureStories,
  featuredArticle,
  featuredJob,
  historyFacts,
  historyPillars,
  historyStories,
  jobs,
  livePoll,
  livePollEn,
  marketplaceListings,
  pollQuestion,
  pollQuestionEn,
  topStories,
  uniquenessFacts,
  videos,
  weather,
} from "@/data/mock";
import {
  districtSampleArticles,
  districtSampleJobs,
  districtSampleListings,
} from "@/data/district-samples";

const allArticles = [...articles, ...districtSampleArticles];
const allJobs = [...jobs, ...districtSampleJobs];
const allListings = [...marketplaceListings, ...districtSampleListings];

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

function daysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

const ARTICLE_AGES_MINUTES = [45, 20, 180, 2880, 90, 55];

function mockArticleRow(a: typeof articles[number], index = 0) {
  const ageMin = ARTICLE_AGES_MINUTES[index % ARTICLE_AGES_MINUTES.length];
  const publishedAt = new Date(minutesAgo(ageMin));
  const updatedAt =
    index === 0
      ? new Date(minutesAgo(15))
      : index === 1
        ? publishedAt
        : new Date(minutesAgo(Math.max(ageMin - 30, 5)));

  return {
    id: a.id,
    slug: a.slug ?? a.id,
    title: a.title,
    titleHindi: a.titleHindi ?? null,
    excerpt: a.excerpt,
    excerptHindi: a.excerptHindi ?? null,
    body: a.excerpt,
    district: a.district,
    category: a.category,
    verified: a.verified,
    breaking: a.breaking ?? false,
    published: true,
    publishedAt,
    sourceId: null,
    correspondentId: null,
    currentVersion: 1,
    createdAt: publishedAt,
    updatedAt,
    source: {
      name: a.sourceName,
      baseUrl: a.sourceUrl ?? SITE_URL.replace(/\/$/, ""),
    },
    ingests: a.sourceUrl ? [{ rawUrl: a.sourceUrl }] : [],
  };
}

export function getPrototypeHomeData() {
  const featured = {
    ...featuredArticle,
    publishedAt: minutesAgo(50),
    updatedAt: minutesAgo(12),
  };

  return {
    featured,
    topStories,
    marketplace: marketplaceListings.slice(0, 4).map((m, i) => ({
      ...m,
      postedAt: daysAgo(3 + i),
    })),
    jobs: jobs.slice(0, 3).map((j, i) => ({
      ...j,
      postedAt: daysAgo(7 + i * 4),
    })),
    poll: {
      id: "prototype-poll",
      question: pollQuestion,
      questionEn: pollQuestionEn,
      options: livePoll,
      optionsEn: livePollEn,
    },
    weather,
    prototype: true,
  };
}

export function getPrototypeArticleRows() {
  return allArticles.map((a, i) => mockArticleRow(a, i));
}

export function getPrototypeArticleBySlug(slug: string) {
  const article = allArticles.find((a) => a.id === slug || a.slug === slug);
  return article ? mockArticleRow(article) : null;
}

export function getPrototypeJobsData() {
  return {
    jobs: allJobs
      .filter((j) => j.id !== featuredJob.id)
      .map((j, i) => ({ ...j, postedAt: daysAgo(10 + i * 5) })),
    featured: { ...featuredJob, postedAt: daysAgo(14) },
    courses,
    prototype: true,
  };
}

export function getPrototypeMarketplaceData() {
  return {
    listings: allListings.map((m, i) => ({
      ...m,
      postedAt: daysAgo(2 + i),
    })),
    prototype: true,
  };
}

export function getPrototypeCultureData() {
  return {
    pillars: culturePillars,
    facts: uniquenessFacts,
    stories: cultureStories,
    prototype: true,
  };
}

export function getPrototypeHistoryData() {
  return {
    pillars: historyPillars,
    facts: historyFacts,
    stories: historyStories,
    prototype: true,
  };
}

export function getPrototypeVideosData() {
  return { videos, prototype: true };
}

export function getPrototypeAdTiers() {
  return { tiers: adTiers, prototype: true };
}

export function getPrototypeBreaking() {
  return { headlines: breakingHeadlines, headlinesEn: breakingHeadlinesEn };
}
