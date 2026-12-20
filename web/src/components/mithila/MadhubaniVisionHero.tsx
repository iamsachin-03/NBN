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
        <p className="text-xs font-semibold text-brand">
          {t.heritage.bannerTitle}
        </p>
        <h2 className="madhubani-vision-hero__title font-display mt-1">
          {t.mithilaTheme.visionTitle}
        </h2>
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
