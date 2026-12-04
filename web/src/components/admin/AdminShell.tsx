import Link from "next/link";
import { auth } from "@/auth";
import { AdminNav, type AdminNavItem } from "./AdminNav";

const NAV: AdminNavItem[] = [
  { href: "/admin", label: "Overview", adminOnly: false },
  { href: "/admin/control", label: "Operations control", adminOnly: true },
  { href: "/admin/automation", label: "Automation", adminOnly: true },
  { href: "/admin/agents", label: "Agents", adminOnly: true },
  { href: "/admin/review", label: "Review queue", adminOnly: false },
  { href: "/admin/correspondents", label: "Correspondents", adminOnly: false },
  { href: "/admin/content", label: "Live story desk", adminOnly: false },
  { href: "/admin/sources", label: "Sources", adminOnly: false },
  { href: "/admin/videos", label: "Videos", adminOnly: false },
  { href: "/admin/releases", label: "Releases", adminOnly: false },
];

export async function AdminShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  return (
    <div className="mb-8 -mt-2">
      <div className="rounded-xl border border-stone-200 bg-white shadow-card overflow-hidden dark:border-stone-700 dark:bg-stone-900">
        <div className="border-b border-mithila-gold/20 bg-mithila-parchment/60 px-4 py-3 sm:px-6 dark:border-stone-700 dark:bg-stone-800/80">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-mithila-earth/70">
                Administration
              </p>
              <p className="truncate text-sm text-stone-600 dark:text-stone-400">
                {session?.user?.email} · {session?.user?.role}
              </p>
            </div>
            <Link
              href="/"
              className="shrink-0 text-sm text-brand hover:text-brand-dark"
            >
              ← Back to site
            </Link>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          <aside
            className="border-b border-mithila-gold/15 bg-mithila-cream/40 lg:w-52 lg:border-b-0 lg:border-r shrink-0 dark:border-stone-700 dark:bg-stone-900/60"
            aria-label="Admin navigation"
          >
            <AdminNav items={NAV.filter((item) => isAdmin || !item.adminOnly)} />
          </aside>

          <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
