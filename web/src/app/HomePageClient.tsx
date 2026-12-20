"use client";

import Link from "next/link";
import { HeroBanner } from "@/components/HeroBanner";
import { TopStoriesGrid, TopStoriesList } from "@/components/TopStoriesGrid";
import {
  LivePoll,
  WeatherWidget,
} from "@/components/SidebarWidgets";
import { PrototypeBanner } from "@/components/PrototypeBanner";
import { MadhubaniVisionHero } from "@/components/mithila/MadhubaniVisionHero";
import { ContentFeedMeta } from "@/components/ContentFeedMeta";
import { GovQuickLinks } from "@/components/platform/GovQuickLinks";
import { CultureTeaser } from "@/components/platform/CultureTeaser";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";
import type {
  NewsArticle,
  PollOption,
  TopStoryCard,
  WeatherSnapshot,
} from "@/lib/types";

const LIST_SIZE = 4;

export function HomePageClient({
  featured,
  topStories,
  poll,
  weather,
  prototype,
}: {
  featured: NewsArticle | null;
  topStories: TopStoryCard[];
  poll: {
    id: string;
    question: string;
    questionEn?: string;
    options: PollOption[];
    optionsEn: PollOption[];
  } | null;
  weather: WeatherSnapshot[];
  prototype?: boolean;
}) {
  const { t, f } = useLocale();
  const listed = topStories.slice(0, LIST_SIZE);
  const more = topStories.slice(LIST_SIZE);

  return (
    <div className="space-y-8">
      {prototype && <PrototypeBanner />}

      <section className="grid gap-4 lg:grid-cols-12" aria-label={t.home.newsSection}>
        <div className="lg:col-span-8">
          {featured ? (
            <HeroBanner article={featured} />
          ) : (
            <EmptyState
              icon="🗞️"
              title={f.empty.featuredTitle}
              body={f.empty.featuredBody}
              action={{ href: "/news", label: f.empty.browseNews }}
            />
          )}
        </div>
        {listed.length > 0 && (
          <div className="lg:col-span-4">
            <TopStoriesList stories={listed} title={f.regions.latestNews} />
          </div>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <ContentFeedMeta />
        <Link href="/news" className="btn-brand-outline px-4 text-sm">
          {f.empty.browseNews} →
        </Link>
      </div>

      {more.length > 0 && <TopStoriesGrid stories={more} />}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          <CultureTeaser />
          <GovQuickLinks />
        </div>
        <aside className="space-y-4">
          {weather.length > 0 && <WeatherWidget snapshots={weather} />}
          {poll && (
            <LivePoll
              pollId={poll.id}
              question={poll.question}
              questionEn={poll.questionEn}
              options={poll.options}
              optionsEn={poll.optionsEn}
            />
          )}
        </aside>
      </div>

      <MadhubaniVisionHero />
    </div>
  );
}
