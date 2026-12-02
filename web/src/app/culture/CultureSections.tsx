"use client";

import type { CulturePillar, CultureStory, UniquenessFact } from "@/lib/types";
import { MithilaSectionHeading } from "@/components/mithila/MithilaSectionHeading";
import { CultureLiteratureSection } from "./CultureLiteratureSection";

export function CultureSections({
  pillars,
  facts,
  stories,
}: {
  pillars: CulturePillar[];
  facts: UniquenessFact[];
  stories: CultureStory[];
}) {
  return (
    <>
      {pillars.length > 0 && (
        <section>
          <MithilaSectionHeading>Featured</MithilaSectionHeading>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <article key={p.id} className={`madhubani-panel ${p.color}`}>
                <span className="text-3xl" aria-hidden>{p.emoji}</span>
                <h3 className="mt-2 font-bold text-gray-900 dark:text-stone-100">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-stone-400">
                  {p.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {facts.length > 0 && (
        <section>
          <MithilaSectionHeading>North Bihar Uniqueness</MithilaSectionHeading>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((u) => (
              <div key={u.id} className="madhubani-panel flex gap-3">
                <span className="shrink-0 text-2xl" aria-hidden>{u.emoji}</span>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-stone-100">
                    {u.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-stone-400">
                    {u.fact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {stories.length > 0 && <CultureLiteratureSection stories={stories} />}
    </>
  );
}
