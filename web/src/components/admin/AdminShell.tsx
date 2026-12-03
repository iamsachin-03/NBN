import Link from "next/link";
import { auth } from "@/auth";

const NAV = [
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-mithila-earth/70">
                Administration
              </p>
              <p className="text-sm text-stone-600">
                {session?.user?.email} · {session?.user?.role}
              </p>
            </div>
            <Link
              href="/"
              className="text-sm text-brand hover:text-brand-dark"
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
            <nav className="flex flex-wrap gap-1 p-3 lg:flex-col lg:p-4">
              {NAV.map((item) => {
                if (item.adminOnly && !isAdmin) return null;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-white hover:text-brand transition dark:text-stone-300 dark:hover:bg-stone-800"
                  >
                    {item.label}
                    {item.adminOnly && (
                      <span className="ml-1 text-[10px] text-mithila-saffron">
                        ADMIN
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
