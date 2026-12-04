"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type AdminNavItem = { href: string; label: string; adminOnly: boolean };

export function AdminNav({ items }: { items: AdminNavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <nav className="header-nav-scroll flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible lg:p-4">
      {items.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
              active
                ? "bg-brand text-white"
                : "text-stone-700 hover:bg-white hover:text-brand dark:text-stone-300 dark:hover:bg-stone-800"
            }`}
          >
            {item.label}
            {item.adminOnly && (
              <span className={`ml-1 text-[10px] font-bold ${active ? "text-white/80" : "text-mithila-earth dark:text-amber-300"}`}>
                ADMIN
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
