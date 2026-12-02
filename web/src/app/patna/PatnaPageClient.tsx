"use client";

import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/contexts/LocaleContext";
import type { NewsArticle } from "@/lib/types";
import { NewsPageClient } from "../news/NewsPageClient";

export function PatnaPageClient({
  initialArticles,
}: {
  initialArticles: NewsArticle[];
}) {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <PageHero
        title={t.sectionPages.patna.title}
        subtitle={t.sectionPages.patna.subtitle}
        hindi={t.sectionPages.patna.hindi}
      />
      <NewsPageClient
        initialArticles={initialArticles}
        lockedDistrict="Patna"
        pageBanner={t.sectionPages.patna.banner}
      />
    </div>
  );
}
