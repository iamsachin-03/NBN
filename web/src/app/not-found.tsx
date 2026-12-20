"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export default function NotFound() {
  const { t } = useLocale();
  const f = t.notFound;

  return (
    <section className="mx-auto my-10 max-w-2xl rounded-card border border-hairline bg-surface px-6 py-14 text-center sm:py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand">{f.kicker}</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">{f.title}</h1>
      <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink-muted">{f.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/news" className="btn-brand">
          {f.news}
        </Link>
        <Link href="/" className="btn-brand-outline">
          {f.home}
        </Link>
        <Link href="/search" className="btn-brand-outline">
          {f.search}
        </Link>
      </div>
    </section>
  );
}
