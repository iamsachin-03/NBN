"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function MithilaHeritageBanner({
  variant = "default",
}: {
  variant?: "default" | "culture" | "compact";
}) {
  const { t } = useLocale();

  if (variant === "compact") {
    return (
      <p
        className="mithila-heritage-banner-compact text-center text-xs text-mithila-earth dark:text-amber-100/90"
        role="note"
      >
        {t.heritage.ribbon}
      </p>
    );
  }

  return (
    <div
      className={`mithila-heritage-banner ${
        variant === "culture" ? "mithila-heritage-banner--culture" : ""
      }`}
      role="region"
      aria-label={t.heritage.bannerAria}
    >
      <div className="mithila-heritage-banner__inner">
        <p className="mithila-heritage-banner__title font-display">
          {t.heritage.bannerTitle}
        </p>
        <p className="mithila-heritage-banner__subtitle">{t.heritage.banner}</p>
      </div>
    </div>
  );
}
