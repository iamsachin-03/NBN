"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function MadhubaniVisionHero() {
  const { t } = useLocale();

  return (
    <section
      className="madhubani-vision-hero"
      aria-label={t.mithilaTheme.visionAria}
    >
      <div className="madhubani-vision-hero__band" aria-hidden />
      <div className="madhubani-vision-hero__body">
        <div className="madhubani-vision-hero__motif" aria-hidden />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mithila-earth dark:text-amber-200/90">
          {t.heritage.bannerTitle}
        </p>
        <h1 className="madhubani-vision-hero__title font-display mt-1">
          {t.mithilaTheme.visionTitle}
        </h1>
        <p className="madhubani-vision-hero__text">{t.mithilaTheme.visionBody}</p>
        <ul className="madhubani-vision-pillars">
          {t.mithilaTheme.visionPillars.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
