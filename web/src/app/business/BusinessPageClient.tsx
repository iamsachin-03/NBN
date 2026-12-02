"use client";

import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/contexts/LocaleContext";
import type { NewsArticle } from "@/lib/types";
import { NewsPageClient } from "../news/NewsPageClient";

export function BusinessPageClient({
  initialArticles,
}: {
  initialArticles: NewsArticle[];
}) {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <PageHero
        title={t.sectionPages.business.title}
        subtitle={t.sectionPages.business.subtitle}
        hindi={t.sectionPages.business.hindi}
      />
      <NewsPageClient
        initialArticles={initialArticles}
        lockedCategory="Business"
        pageBanner={t.sectionPages.business.banner}
      />
    </div>
  );
}
