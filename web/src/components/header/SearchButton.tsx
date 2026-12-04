"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";

export function SearchButton() {
  const { f } = useLocale();
  const active = usePathname() === "/search";
  return (
    <Link
      href="/search"
      className="header-control w-9 justify-center"
      aria-label={f.search.open}
      aria-current={active ? "page" : undefined}
      title={f.search.open}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    </Link>
  );
}
