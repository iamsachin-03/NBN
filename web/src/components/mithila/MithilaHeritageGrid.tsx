"use client";

import {
  HERITAGE_PILLAR_IDS,
  HERITAGE_PILLAR_META,
  type HeritagePillarId,
} from "@/lib/mithila-heritage";
import { useLocale } from "@/contexts/LocaleContext";

export function MithilaHeritageGrid() {
  const { t } = useLocale();

  return (
    <section aria-labelledby="mithila-heritage-heading">
      <h2
        id="mithila-heritage-heading"
        className="font-display text-lg font-bold text-gray-900 dark:text-stone-100"
      >
        {t.heritage.gridTitle}
      </h2>
      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
        {t.heritage.gridSubtitle}
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {HERITAGE_PILLAR_IDS.map((id) => {
          const meta = HERITAGE_PILLAR_META[id];
          const pillar = t.heritage.pillars[id];
          return (
            <li
              key={id}
              className={`madhubani-panel mithila-frame mithila-pillar-card ${meta.accent}`}
            >
              <span className="text-2xl" aria-hidden>{meta.emoji}</span>
              <h3 className="mt-2 font-bold text-gray-900 dark:text-stone-100">
                {pillar.title}
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                {pillar.desc}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Single pillar highlight for inline use */
export function MithilaPillarBadge({ id }: { id: HeritagePillarId }) {
  const { t } = useLocale();
  const meta = HERITAGE_PILLAR_META[id];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-mithila-gold/40 bg-mithila-cream/80 px-2.5 py-0.5 text-xs font-medium text-mithila-earth dark:border-amber-700/40 dark:bg-stone-800 dark:text-amber-100">
      <span aria-hidden>{meta.emoji}</span>
      {t.heritage.pillars[id].title}
    </span>
  );
}
