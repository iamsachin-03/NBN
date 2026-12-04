"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { HERITAGE_HUB_PATH, isHeritagePath } from "@/lib/heritage-routes";
import { NAV_GROUPS } from "@/lib/platform-segments";

export function useNavGroups() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { t, f } = useLocale();
  const isStaff = session?.user?.role === "ADMIN" || session?.user?.role === "EDITOR";
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === HERITAGE_HUB_PATH) return isHeritagePath(pathname);
    return pathname.startsWith(href);
  };

  const explore = {
    key: "explore",
    label: f.regions.nav,
    items: [
      { href: "/regions", label: `🗺️ ${f.regions.nav}`, active: isActive("/regions") },
      { href: "/kids", label: `🧒 ${f.kids.nav}`, active: isActive("/kids") },
    ],
  };
  return [
    explore,
    ...NAV_GROUPS.filter((g) => g.labelKey !== "earn" || isStaff).map((g) => ({
      key: g.labelKey,
      label: t.navGroups[g.labelKey],
      items: g.items.map((item) => ({ href: item.href, label: t.nav[item.key], active: isActive(item.href) })),
    })),
  ];
}

/** One scrollable row; group labels are dropped in favour of separators to keep the bar to a single line. */
export function MainNav() {
  const groups = useNavGroups();
  const [explore, ...rest] = groups;

  return (
    <nav className="madhubani-header__nav hide-for-elder" aria-label="Main navigation">
      <div className="site-container header-nav-scroll flex items-center gap-1 overflow-x-auto py-1.5">
        {explore.items.map((item) => (
          <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined} className={`header-pill ${item.active ? "is-active" : ""}`}>
            {item.label}
          </Link>
        ))}
        {rest.map((g) => (
          <div key={g.key} className="flex shrink-0 items-center">
            <span className="mx-1.5 h-4 w-px bg-stone-300 dark:bg-stone-600" aria-hidden />
            <ul className="flex">
              {g.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={`block whitespace-nowrap px-2.5 py-1.5 text-sm font-medium transition ${
                      item.active ? "madhubani-nav-active" : "text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
