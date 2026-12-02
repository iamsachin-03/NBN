"use client";

import { useLocale } from "@/contexts/LocaleContext";

export function MithilaSectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`madhubani-section-title ${className}`}>{children}</h2>
  );
}
