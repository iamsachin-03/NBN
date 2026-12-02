"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import type { ContactPageContent, StaticPageContent } from "@/i18n/page-content/types";

function ContentSections({ content }: { content: StaticPageContent }) {
  return (
    <div className="space-y-8">
      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-lg font-bold text-gray-900 dark:text-stone-100">{section.heading}</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700">
            {section.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function StaticContentPage({
  page,
}: {
  page: "about" | "terms" | "privacy";
}) {
  const { t } = useLocale();
  const content = t.pages[page];

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2 border-b border-mithila-gold/20 pb-6 dark:border-stone-700">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-stone-100 md:text-3xl">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="text-sm text-stone-600">{content.subtitle}</p>
        )}
        <p className="text-xs text-stone-500">
          {t.pages.lastUpdatedLabel}: {content.lastUpdated}
        </p>
      </header>
      <ContentSections content={content} />
    </article>
  );
}

export function ContactPageContent() {
  const { t } = useLocale();
  const content = t.pages.contact as ContactPageContent;

  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2 border-b border-mithila-gold/20 pb-6 dark:border-stone-700">
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-stone-100 md:text-3xl">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="text-sm text-stone-600">{content.subtitle}</p>
        )}
        <p className="text-xs text-stone-500">
          {t.pages.lastUpdatedLabel}: {content.lastUpdated}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            {content.emailLabel}
          </p>
          <a
            href={`mailto:${content.email}`}
            className="mt-2 block text-lg font-semibold text-brand hover:underline"
          >
            {content.email}
          </a>
          <p className="mt-3 text-xs text-stone-500">{content.responseTime}</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-stone-700 dark:bg-stone-900">
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            {content.officeLabel}
          </p>
          <p className="mt-2 text-sm text-gray-700">{content.officeAddress}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/correspondent" className="btn-brand px-4 py-2 text-sm">
          {content.reportLabel}
        </Link>
        <Link
          href="/advertise"
          className="rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-light"
        >
          {content.advertiseLabel}
        </Link>
      </div>

      <ContentSections content={content} />
    </article>
  );
}
