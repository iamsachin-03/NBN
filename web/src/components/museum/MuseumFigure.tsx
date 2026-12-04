"use client";

import Image from "next/image";
import { MEDIA_KIND_LABEL, MUSEUM_UI as UI, type MuseumExhibit } from "@/data/museum-collection";
import { usePick } from "@/components/culture/shared";

export function MuseumFigure({
  exhibit,
  sizes,
  priority = false,
  caption = true,
}: {
  exhibit: MuseumExhibit;
  sizes: string;
  priority?: boolean;
  caption?: boolean;
}) {
  const pick = usePick();
  const m = exhibit.media;
  return (
    <figure className="museum-figure">
      <div className="museum-figure__frame">
        <Image src={m.src} alt={pick(exhibit.alt)} width={m.width} height={m.height} sizes={sizes} priority={priority} className="museum-figure__img" />
        <span className={`museum-kind-chip museum-kind-chip--${m.kind}`}>{pick(MEDIA_KIND_LABEL[m.kind])}</span>
      </div>
      {caption && (
        <figcaption className="mt-1.5 text-[11px] leading-snug text-stone-500 dark:text-stone-400">
          {pick(UI.credit)}:{" "}
          <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
            {m.credit}
          </a>
          {" · "}
          {m.licenseUrl ? (
            <a href={m.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {m.license}
            </a>
          ) : (
            m.license
          )}
        </figcaption>
      )}
    </figure>
  );
}
