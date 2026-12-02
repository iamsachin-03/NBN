"use client";

import Image from "next/image";
import { useState } from "react";

type MuseumImageProps = {
  src: string;
  alt: string;
  credit?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

export function MuseumImage({
  src,
  alt,
  credit,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
}: MuseumImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`museum-image-fallback flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-amber-100 via-orange-50 to-rose-100 dark:from-stone-800 dark:via-stone-900 dark:to-amber-950 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="px-4 text-center text-xs text-stone-600 dark:text-stone-400">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <figure className={`museum-figure ${className}`}>
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-200 dark:bg-stone-800">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition duration-500 hover:scale-[1.03]"
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
        />
      </div>
      {credit && (
        <figcaption className="museum-image-credit">{credit}</figcaption>
      )}
    </figure>
  );
}
