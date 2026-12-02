"use client";

import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/contexts/LocaleContext";
import { GOVERNMENT_SERVICE_CATEGORIES } from "@/lib/government-services";

export function ServicesPageClient() {
  const { locale, t } = useLocale();

  return (
    <div className="space-y-8">
      <PageHero
        title={t.govServices.title}
        subtitle={t.govServices.subtitle}
        hindi={t.govServices.hindi}
      />

      <p className="madhubani-panel text-sm text-stone-700 dark:text-stone-300">
        {t.govServices.banner}
      </p>

      <div className="space-y-8">
        {GOVERNMENT_SERVICE_CATEGORIES.map((cat) => {
          const title = locale === "hi" ? cat.titleHindi : cat.title;
          return (
            <section key={cat.id} className="madhubani-panel">
              <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                <span className="mr-2" aria-hidden>{cat.emoji}</span>
                {title}
              </h2>
              <ul className="mt-4 space-y-4">
                {cat.links.map((link) => {
                  const name =
                    locale === "hi" && link.nameHindi
                      ? link.nameHindi
                      : link.name;
                  const desc =
                    locale === "hi" && link.descriptionHindi
                      ? link.descriptionHindi
                      : link.description;
                  return (
                    <li
                      key={link.id}
                      className="border-b border-stone-200 pb-4 last:border-0 last:pb-0 dark:border-stone-700"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                            {name}
                          </h3>
                          <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                            {desc}
                          </p>
                        </div>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-brand shrink-0 px-3 py-1.5 text-xs"
                        >
                          {t.govServices.openSource}
                        </a>
                      </div>
                      <p className="mt-2 text-xs text-stone-500 dark:text-stone-500">
                        {t.govServices.sourceLabel}:{" "}
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand hover:underline"
                        >
                          {link.url.replace(/^https?:\/\//, "")}
                        </a>
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="text-center text-xs text-stone-500 dark:text-stone-400">
        {t.govServices.officialNote}
      </p>
    </div>
  );
}
