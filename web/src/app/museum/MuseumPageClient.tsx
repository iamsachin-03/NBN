"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { MuseumExhibitVisual } from "@/components/museum/MuseumExhibitVisual";
import { MuseumImage } from "@/components/museum/MuseumImage";
import { MuseumVideoJourney } from "@/components/museum/MuseumVideoJourney";
import {
  MUSEUM_GALLERIES,
  getFeaturedExhibits,
  getMuseumExhibitsByGallery,
  getMuseumTravelTrails,
} from "@/data/museum-exhibits";
import { MUSEUM_HERO_IMAGES, MUSEUM_JOURNEY_VIDEOS } from "@/data/museum-journey-videos";
import { VideoEmbed } from "@/components/VideoEmbed";
import { parseVideoUrl } from "@/lib/video-url";
import type { MuseumExhibit, MuseumGalleryId, MuseumTravelTrail, District } from "@/lib/types";

type FilterId = MuseumGalleryId | "all";

function pickLocale<T extends string>(locale: string, en: T, hi: T): T {
  return locale === "hi" ? hi : en;
}

function ExhibitCard({ exhibit }: { exhibit: MuseumExhibit }) {
  const [open, setOpen] = useState(false);
  const { locale, t } = useLocale();
  const mg = t.museumPage;

  const title = pickLocale(locale, exhibit.title, exhibit.titleHindi);
  const era = pickLocale(locale, exhibit.era, exhibit.eraHindi);
  const summary = pickLocale(locale, exhibit.summary, exhibit.summaryHindi);
  const story = pickLocale(locale, exhibit.story, exhibit.storyHindi);
  const medium =
    exhibit.medium &&
    pickLocale(locale, exhibit.medium, exhibit.mediumHindi ?? exhibit.medium);
  const galleryLabel = mg.galleries[exhibit.galleryId];

  return (
    <article
      className={`museum-exhibit-card madhubani-panel mithila-frame overflow-hidden ${
        exhibit.featured ? "museum-exhibit-card--featured" : ""
      }`}
    >
      <MuseumExhibitVisual
        exhibit={exhibit}
        locale={locale}
        watchLabel={mg.watchClip}
        hideVideoLabel={mg.showImage}
        imageCreditLabel={mg.photoCredit}
      />

      <div className="p-4 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="museum-gallery-pill">{galleryLabel}</span>
          {exhibit.featured && (
            <span className="rounded bg-brand/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand">
              {mg.featured}
            </span>
          )}
          {exhibit.videoUrl && (
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
              {mg.hasVideo}
            </span>
          )}
          <span className="text-xs text-stone-500 dark:text-stone-400">
            {era} · {exhibit.district}
          </span>
        </div>
        <h3 className="mt-2 font-display text-lg font-bold text-gray-900 dark:text-stone-100">
          {title}
        </h3>
        {medium && (
          <p className="mt-1 text-xs font-medium text-mithila-earth dark:text-amber-200/80">
            {mg.medium}: {medium}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          {summary}
        </p>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-3 text-sm font-semibold text-brand hover:underline"
          aria-expanded={open}
        >
          {open ? mg.collapse : mg.readFull}
        </button>
        {open && (
          <div className="museum-exhibit-story mt-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
            {story.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)} className="mt-2 first:mt-0">
                {para}
              </p>
            ))}
            {exhibit.source && (
              <p className="mt-3 text-xs text-stone-500">
                {mg.source}: {exhibit.source}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function TravelTrailCard({ trail }: { trail: MuseumTravelTrail }) {
  const [showVideo, setShowVideo] = useState(false);
  const { locale, t } = useLocale();
  const mg = t.museumPage;

  const title = pickLocale(locale, trail.title, trail.titleHindi);
  const duration = pickLocale(locale, trail.duration, trail.durationHindi);
  const intro = pickLocale(locale, trail.intro, trail.introHindi);
  const coverAlt =
    locale === "hi" && trail.coverImageAltHindi
      ? trail.coverImageAltHindi
      : trail.coverImageAlt ?? title;

  const parsed = trail.videoUrl ? parseVideoUrl(trail.videoUrl) : null;

  return (
    <article className="museum-trail-card madhubani-panel mithila-frame overflow-hidden">
      {trail.coverImageUrl && !showVideo && (
        <MuseumImage src={trail.coverImageUrl} alt={coverAlt} sizes="400px" />
      )}
      {showVideo && parsed?.embedId && (
        <VideoEmbed
          video={{
            id: trail.id,
            slug: trail.id,
            title,
            description: intro,
            district: (trail.stops[0]?.district ?? "Darbhanga") as District,
            category: "Culture",
            provider: parsed.isShort ? "YOUTUBE_SHORT" : "YOUTUBE",
            videoUrl: trail.videoUrl!,
            embedId: parsed.embedId,
            thumbnailUrl: parsed.thumbnailUrl,
            isShort: parsed.isShort,
            featured: true,
            sourceName: "Heritage trail",
            publishedAt: new Date().toISOString(),
          }}
        />
      )}

      <div className="p-4">
        <div className="flex items-start gap-3">
          <span className="text-3xl" aria-hidden>
            {trail.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-stone-100">
              {title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-brand">
              {mg.duration}: {duration}
            </p>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              {intro}
            </p>
            {parsed?.embedId && (
              <button
                type="button"
                onClick={() => setShowVideo((v) => !v)}
                className="mt-2 text-xs font-semibold text-brand hover:underline"
              >
                {showVideo ? mg.showImage : mg.previewTrail}
              </button>
            )}
            <ol className="museum-trail-stops mt-4 space-y-3">
              {trail.stops.map((stop) => (
                <li key={stop.order} className="flex gap-3">
                  <span
                    className="museum-trail-stop-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    aria-hidden
                  >
                    {stop.order}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-stone-100">
                      {pickLocale(locale, stop.name, stop.nameHindi)}
                    </p>
                    <p className="text-xs text-stone-500">{stop.district}</p>
                    <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                      {pickLocale(locale, stop.highlight, stop.highlightHindi)}
                    </p>
                    {stop.tip && (
                      <p className="mt-1 text-xs text-mithila-earth dark:text-amber-200/90">
                        {mg.tip}:{" "}
                        {pickLocale(locale, stop.tip, stop.tipHindi ?? stop.tip)}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MuseumPageClient() {
  const { locale, t } = useLocale();
  const mg = t.museumPage;
  const [filter, setFilter] = useState<FilterId>("all");

  const featured = useMemo(() => getFeaturedExhibits(), []);
  const exhibits = useMemo(() => getMuseumExhibitsByGallery(filter), [filter]);
  const trails = useMemo(() => getMuseumTravelTrails(), []);

  const filters: { id: FilterId; label: string; emoji: string }[] = [
    { id: "all", label: mg.filterAll, emoji: "🏛️" },
    ...MUSEUM_GALLERIES.map((g) => ({
      id: g.id,
      label: mg.galleries[g.id],
      emoji: g.emoji,
    })),
  ];

  return (
    <div className="museum-page relative space-y-12 pb-12">
      <a href="#museum-journey-heading" className="museum-skip-link">
        {mg.skipToMedia}
      </a>

      <section
        className="museum-hero madhubani-vision-hero lg:grid lg:grid-cols-2 lg:gap-0"
        aria-labelledby="museum-hero-title"
      >
        <div className="madhubani-vision-hero__band lg:col-span-2" aria-hidden />
        <div className="madhubani-vision-hero__body museum-hero__body">
          <div className="madhubani-vision-hero__motif" aria-hidden />
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mithila-earth dark:text-amber-200/90">
            {mg.ribbon}
          </p>
          <h1
            id="museum-hero-title"
            className="madhubani-vision-hero__title font-display mt-1 text-2xl sm:text-3xl"
          >
            {mg.title}
          </h1>
          <p className="madhubani-vision-hero__text">{mg.subtitle}</p>
          <p className="mt-2 text-sm font-medium text-mithila-crimson dark:text-amber-300">
            {mg.titleHindi}
          </p>
          <ul className="madhubani-vision-pillars mt-4">
            {mg.heroTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#museum-journey-heading" className="btn-brand px-4 py-2 text-sm">
              {mg.startJourney}
            </a>
            <Link
              href="/culture"
              className="rounded-lg border border-mithila-gold/50 px-4 py-2 text-sm font-semibold text-mithila-earth hover:bg-mithila-cream/80 dark:border-amber-700/50 dark:text-amber-100 dark:hover:bg-stone-800"
            >
              {mg.linkCulture}
            </Link>
          </div>
        </div>

        <div className="museum-hero-collage grid grid-cols-2 gap-1 p-2 lg:p-3">
          {MUSEUM_HERO_IMAGES.map((img, i) => (
            <div
              key={img.src}
              className={`relative overflow-hidden rounded-lg border-2 border-stone-900/10 dark:border-stone-100/10 ${
                i === 0 ? "col-span-2 row-span-1 aspect-[21/9]" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={locale === "hi" ? img.altHindi : img.alt}
                fill
                className="object-cover"
                sizes={i === 0 ? "100vw" : "50vw"}
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </section>

      <MuseumVideoJourney videos={MUSEUM_JOURNEY_VIDEOS} />

      <section aria-labelledby="museum-featured-heading">
        <h2
          id="museum-featured-heading"
          className="font-display text-xl font-bold text-gray-900 dark:text-stone-100"
        >
          {mg.featuredHall}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          {mg.featuredHallDesc}
        </p>
        <div className="mt-4 grid gap-5 lg:grid-cols-3">
          {featured.map((ex) => (
            <ExhibitCard key={ex.id} exhibit={ex} />
          ))}
        </div>
      </section>

      <section aria-labelledby="museum-galleries-heading">
        <h2
          id="museum-galleries-heading"
          className="font-display text-xl font-bold text-gray-900 dark:text-stone-100"
        >
          {mg.exploreGalleries}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          {mg.exploreGalleriesDesc}
        </p>
        <div
          className="mt-4 flex flex-wrap gap-2"
          role="tablist"
          aria-label={mg.exploreGalleries}
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`museum-filter-pill ${filter === f.id ? "museum-filter-pill--active" : ""}`}
            >
              <span aria-hidden>{f.emoji}</span> {f.label}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {exhibits.map((ex) => (
            <ExhibitCard key={ex.id} exhibit={ex} />
          ))}
        </div>
        {exhibits.length === 0 && (
          <p className="mt-4 text-sm text-stone-500">{mg.emptyGallery}</p>
        )}
      </section>

      <section aria-labelledby="museum-trails-heading">
        <h2
          id="museum-trails-heading"
          className="font-display text-xl font-bold text-gray-900 dark:text-stone-100"
        >
          {mg.travelTrails}
        </h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          {mg.travelTrailsDesc}
        </p>
        <div className="mt-4 grid gap-5 xl:grid-cols-3">
          {trails.map((trail) => (
            <TravelTrailCard key={trail.id} trail={trail} />
          ))}
        </div>
      </section>

      <section className="museum-cta rounded-xl border border-mithila-gold/40 bg-mithila-cream/60 p-6 dark:border-amber-800/40 dark:bg-stone-900/80">
        <h2 className="font-display text-lg font-bold text-gray-900 dark:text-stone-100">
          {mg.ctaTitle}
        </h2>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          {mg.ctaBody}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/culture" className="text-sm font-semibold text-brand hover:underline">
            {mg.linkCulture} →
          </Link>
          <Link href="/history" className="text-sm font-semibold text-brand hover:underline">
            {mg.linkHistory} →
          </Link>
          <Link href="/videos" className="text-sm font-semibold text-brand hover:underline">
            {mg.linkVideos} →
          </Link>
        </div>
      </section>

      <p className="text-center text-xs text-stone-500">{mg.sampleNote}</p>
    </div>
  );
}
