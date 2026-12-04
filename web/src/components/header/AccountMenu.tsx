"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { isCorrespondentOrStaff } from "@/lib/auth/roles";
import { useDismiss } from "./useDismiss";

export function useAccountLinks() {
  const { data: session } = useSession();
  const { t, f } = useLocale();
  const role = session?.user?.role;
  const links: { href: string; label: string }[] = [];
  if (isCorrespondentOrStaff(role)) links.push({ href: "/correspondent", label: f.menu.report });
  if (role === "ADMIN" || role === "EDITOR") links.push({ href: "/admin", label: t.header.admin });
  if (role === "ADMIN") links.push({ href: "/admin/control", label: f.menu.control });
  return { user: session?.user ?? null, links };
}

function initials(name: string) {
  return name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function AccountMenu() {
  const { t, f } = useLocale();
  const { user, links } = useAccountLinks();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  if (!user) {
    return (
      <>
        <Link href="/login" className="header-link">
          {t.header.login}
        </Link>
        <Link href="/alerts" className="btn-brand whitespace-nowrap px-4 py-1.5">
          {t.header.subscribe}
        </Link>
      </>
    );
  }

  const label = user.name ?? user.email ?? "";
  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="header-control gap-2 pl-1 pr-2"
        title={f.menu.account}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-white" aria-hidden>
          {initials(label)}
        </span>
        <span className="max-w-[9rem] truncate text-sm font-semibold">{label}</span>
        <span aria-hidden className="text-[10px]">▾</span>
      </button>
      {open && (
        <div role="menu" className="header-popover right-0 w-56 py-1">
          <p className="truncate border-b border-stone-200 px-4 py-2 text-xs text-stone-500 dark:border-stone-700">{user.email}</p>
          {links.map((l) => (
            <Link key={l.href} href={l.href} role="menuitem" onClick={close} className="block px-4 py-2 text-sm hover:bg-brand/10">
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            role="menuitem"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="block w-full border-t border-stone-200 px-4 py-2 text-left text-sm hover:bg-brand/10 dark:border-stone-700"
          >
            {t.header.logout}
          </button>
        </div>
      )}
    </div>
  );
}
