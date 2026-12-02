"use client";

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { useLocale } from "@/contexts/LocaleContext";

const TIER_STYLES: Record<string, string> = {
  TIER_1_GOV: "border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20",
  TIER_2_INSTITUTE: "border-sky-500/40 bg-sky-50/50 dark:bg-sky-950/20",
  TIER_3_COMMERCIAL: "border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20",
  UNVERIFIED: "border-stone-300 bg-stone-50/50 dark:border-stone-600 dark:bg-stone-900/50",
};

export function HowWeVerifyPageClient() {
  const { t } = useLocale();
  const page = t.pages.howWeVerify;

  return (
    <article className="space-y-8">
      <PageHero
        title={page.title}
        subtitle={page.subtitle ?? ""}
        hindi={page.hindi}
      />

      <p className="text-xs text-stone-500">
        {t.pages.lastUpdatedLabel}: {page.lastUpdated}
      </p>

      <div className="space-y-8">
        {page.sections.map((section) => (
          <section key={section.heading} className="madhubani-panel">
            <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
              {section.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="madhubani-panel">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {page.workflowTitle}
        </h2>
        <ol className="mt-4 space-y-4">
          {page.workflowSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
                aria-hidden
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="madhubani-panel">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {page.trustTitle}
        </h2>
        <ul className="mt-4 space-y-3">
          {page.trustTiers.map((tier) => (
            <li
              key={tier.tierKey}
              className={`rounded-lg border-l-4 p-4 ${
                TIER_STYLES[tier.tierKey] ?? TIER_STYLES.UNVERIFIED
              }`}
            >
              <h3 className="font-semibold text-stone-900 dark:text-stone-100">
                {tier.label}
              </h3>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                {tier.description}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-stone-600 dark:text-stone-400">
          <Link href="/sources" className="font-semibold text-brand hover:underline">
            {page.sourcesLink}
          </Link>
        </p>
      </section>

      <section className="madhubani-panel">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {page.badgesTitle}
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-stone-700 dark:text-stone-300">
          {page.badgeNotes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="text-brand" aria-hidden>•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="madhubani-panel border-l-4 border-brand">
        <h2 className="text-lg font-bold text-stone-900 dark:text-stone-100">
          {page.correctionsTitle}
        </h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
          {page.correctionsParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-brand px-4 py-2 text-sm">
            {page.contactCta}
          </Link>
          <Link href="/correspondent" className="btn-brand-outline px-4 py-2 text-sm">
            {page.reportCta}
          </Link>
        </div>
      </section>
    </article>
  );
}
