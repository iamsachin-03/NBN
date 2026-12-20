"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import type { ContactPageContent, StaticPageContent } from "@/i18n/page-content/types";

function ContentSections({ content }: { content: StaticPageContent }) {
  return (
    <div className="space-y-8">
      {content.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-display text-xl font-bold text-ink">{section.heading}</h2>
          <div className="mt-3 space-y-4 text-[1.0625rem] leading-[1.8] text-ink">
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
    <article className="mx-auto max-w-[44rem] space-y-8">
      <header className="space-y-2 border-b border-hairline pb-6">
        <h1 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-4xl">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="text-lg text-ink-muted">{content.subtitle}</p>
        )}
        <p className="text-xs text-ink-muted">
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
    <article className="mx-auto max-w-[44rem] space-y-8">
      <header className="space-y-2 border-b border-hairline pb-6">
        <h1 className="font-display text-3xl font-extrabold leading-tight text-ink md:text-4xl">
          {content.title}
        </h1>
        {content.subtitle && (
          <p className="text-lg text-ink-muted">{content.subtitle}</p>
        )}
        <p className="text-xs text-ink-muted">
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
