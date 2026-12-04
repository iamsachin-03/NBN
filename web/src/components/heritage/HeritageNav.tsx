"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { HERITAGE_UI, HERITAGE_WINGS } from "@/data/heritage-hub";
import { HERITAGE_HUB_PATH, heritageWingOf } from "@/lib/heritage-routes";
import { usePick } from "@/components/culture/shared";

export function HeritageNav() {
  const pick = usePick();
  const pathname = usePathname();
  const wing = heritageWingOf(pathname);
  const onHub = pathname === HERITAGE_HUB_PATH;

  return (
    <nav aria-label={pick(HERITAGE_UI.navAria)} className="heritage-nav">
      <Link href={HERITAGE_HUB_PATH} aria-current={onHub ? "page" : undefined} className={`heritage-nav__home ${onHub ? "is-active" : ""}`}>
        🪔 {pick(HERITAGE_UI.hub)}
      </Link>
      <span className="heritage-nav__sep" aria-hidden>
        ›
      </span>
      <ul className="heritage-nav__tabs">
        {HERITAGE_WINGS.map((w) => {
          const active = wing === w.id;
          return (
            <li key={w.id}>
              <Link href={w.href} aria-current={active ? "page" : undefined} className={`heritage-nav__tab ${active ? "is-active" : ""}`}>
                <span aria-hidden>{w.emoji}</span> {pick(w.name)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function HeritageShell({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-5">
      <HeritageNav />
      {children}
    </div>
  );
}
