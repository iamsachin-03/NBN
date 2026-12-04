"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { signOut } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { useExperience } from "@/contexts/ExperienceContext";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAccountLinks } from "./AccountMenu";
import { useDismiss } from "./useDismiss";
import { useNavGroups } from "./MainNav";

export function MobileMenu() {
  const { t, f, locale } = useLocale();
  const pathname = usePathname();
  const { district } = useExperience();
  const mine = district ? getDistrictByName(district) : undefined;
  const { user, links } = useAccountLinks();
  const groups = useNavGroups();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  useEffect(close, [pathname, close]);

  return (
    <div ref={ref} className="sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="header-control w-10 justify-center"
        aria-label={open ? f.menu.close : f.menu.open}
      >
        <span aria-hidden className="text-lg leading-none">{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <div id="mobile-menu" className="header-popover inset-x-3 top-full mt-1 max-h-[calc(100dvh-6rem)] overflow-y-auto p-4">
          <div className="flex items-center justify-between gap-3">
            <LanguageToggle full />
            <ThemeToggle />
          </div>
          {mine && (
            <Link href={districtHref(mine)} className="mt-3 block rounded-lg bg-brand/10 px-3 py-2 text-sm font-semibold text-brand">
              📍 {f.a11y.myDistrict}: {districtLabel(mine.name, locale === "hi")}
            </Link>
          )}
          <nav className="mt-3 space-y-3" aria-label={f.menu.browse}>
            {groups.map((g) => (
              <div key={g.key}>
                <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">{g.label}</p>
                <ul className="mt-1 grid grid-cols-2 gap-1">
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={item.active ? "page" : undefined}
                        className={`block rounded-md px-2 py-2 text-sm ${item.active ? "bg-brand text-white" : "hover:bg-brand/10"}`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-4 border-t border-stone-200 pt-3 dark:border-stone-700">
            {user ? (
              <>
                <p className="truncate text-xs text-stone-500">{user.email}</p>
                <ul className="mt-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="block py-2 text-sm font-semibold text-brand">{l.label}</Link>
                    </li>
                  ))}
                  <li>
                    <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="py-2 text-sm">
                      {t.header.logout}
                    </button>
                  </li>
                </ul>
              </>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" className="flex-1 rounded-lg border-2 border-stone-900 py-2 text-center text-sm font-semibold dark:border-stone-300">
                  {t.header.login}
                </Link>
                <Link href="/alerts" className="btn-brand flex-1 py-2 text-center">
                  {t.header.subscribe}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
