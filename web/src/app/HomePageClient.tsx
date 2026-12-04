"use client";

import Link from "next/link";
import { HeroBanner } from "@/components/HeroBanner";
import { TopStoriesGrid } from "@/components/TopStoriesGrid";
import {
  LivePoll,
  WeatherWidget,
} from "@/components/SidebarWidgets";
import { PrototypeBanner } from "@/components/PrototypeBanner";
import { MadhubaniVisionHero } from "@/components/mithila/MadhubaniVisionHero";
import { ContentFeedMeta } from "@/components/ContentFeedMeta";
import { GovQuickLinks } from "@/components/platform/GovQuickLinks";
import { CultureTeaser } from "@/components/platform/CultureTeaser";
import { SegmentBadge } from "@/components/SegmentBadge";
import { EmptyState } from "@/components/EmptyState";
import { useLocale } from "@/contexts/LocaleContext";
import type {
  NewsArticle,
  PollOption,
  TopStoryCard,
  WeatherSnapshot,
} from "@/lib/types";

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

  return (
    <div className="space-y-6">
      {prototype && <PrototypeBanner />}
      <MadhubaniVisionHero />
      <ContentFeedMeta variant="home" />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <SegmentBadge variant="news" label={t.home.newsSection} />
            </div>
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
          </section>

          {topStories.length > 0 && <TopStoriesGrid stories={topStories} />}

          <div className="grid gap-4 sm:grid-cols-2">
            <CultureTeaser />
            <GovQuickLinks />
          </div>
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
          <div className="madhubani-panel text-sm leading-relaxed text-stone-700 dark:text-stone-300">
            <p className="font-display text-lg font-bold text-mithila-earth dark:text-amber-200">मिथिला से, मिथिला के लिए</p>
            <p className="mt-2">स्थानीय खबर, लोक-स्मृति और सरकारी जानकारी — हर कहानी के मूल स्रोत के साथ।</p>
            <Link href="/culture" className="mt-3 inline-block font-semibold text-brand hover:underline">Explore Mithila heritage →</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
