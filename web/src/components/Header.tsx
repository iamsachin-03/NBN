"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { isCorrespondentOrStaff } from "@/lib/auth/roles";
import { NAV_GROUPS } from "@/lib/platform-segments";
import { BreakingTicker } from "./BreakingTicker";
import { MithilaLogo } from "./mithila/MithilaLogo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { PrototypeToggle } from "./PrototypeToggle";

export function Header() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { t } = useLocale();
  const role = session?.user?.role;
  const isStaff = role === "ADMIN" || role === "EDITOR";
  const isSiteAdmin = role === "ADMIN";
  const canReport = isCorrespondentOrStaff(role);

  return (
    <header className="madhubani-header sticky top-0 z-50">
      <div className="madhubani-stripe" aria-hidden />
      <div className="madhubani-header__bar">
        <div className="site-container flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <MithilaLogo size={44} />
            </div>
            <div>
              <div className="text-sm font-bold tracking-wide text-gray-900 dark:text-stone-100">
                {t.header.brand}
              </div>
              <div className="text-xs font-medium text-mithila-earth dark:text-amber-200/80">
                {t.header.tagline}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <PrototypeToggle />
            <ThemeToggle />
            <LanguageToggle />
            {canReport && (
              <Link
                href="/correspondent"
                className="hidden text-sm font-medium text-gray-700 dark:text-stone-300 sm:block hover:text-brand"
              >
                Report
              </Link>
            )}
            {isStaff && (
              <Link href="/admin" className="text-sm font-medium text-brand">
                {t.header.admin}
              </Link>
            )}
            {isSiteAdmin && (
              <Link
                href="/admin/control"
                className="text-sm font-semibold text-brand underline-offset-2 hover:underline"
              >
                Control
              </Link>
            )}
            {session?.user ? (
              <>
                <span className="hidden text-sm text-gray-600 dark:text-stone-400 sm:inline">
                  {session.user.name ?? session.user.email}
                </span>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm text-gray-600 hover:text-gray-900 dark:text-stone-400 dark:hover:text-stone-100"
                >
                  {t.header.logout}
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="text-sm text-gray-600 hover:text-gray-900 dark:text-stone-400 dark:hover:text-stone-100"
              >
                {t.header.login}
              </Link>
            )}
            <Link href="/signup" className="btn-brand px-4 py-1.5">
              {t.header.subscribe}
            </Link>
          </div>
        </div>
      </div>

      <nav className="madhubani-header__nav" aria-label="Main navigation">
        <div className="site-container flex gap-1 overflow-x-auto pb-0">
          {NAV_GROUPS.filter((group) => group.labelKey !== "earn" || isStaff).map((group, gi) => (
            <div key={group.labelKey} className="flex shrink-0 items-stretch">
              {gi > 0 && (
                <span
                  className="mx-1 hidden self-center text-stone-300 dark:text-stone-600 sm:inline"
                  aria-hidden
                >
                  |
                </span>
              )}
              <div className="flex flex-col">
                <span className="hidden px-3 pt-1 text-[9px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500 md:block">
                  {t.navGroups[group.labelKey]}
                </span>
                <ul className="flex">
                  {group.items.map((item) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`block whitespace-nowrap px-3 py-2 text-sm font-medium transition md:py-1.5 ${
                            active
                              ? "madhubani-nav-active"
                              : "text-stone-700 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                          }`}
                        >
                          {t.nav[item.key]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </nav>

      <BreakingTicker />
    </header>
  );
}
