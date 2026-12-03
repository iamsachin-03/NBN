"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import { districtHref, getDistrictByName } from "@/lib/geo";

/** Five large, labelled destinations shown instead of the full menu in elder mode */
export function ElderNav() {
  const { f } = useLocale();
  const pathname = usePathname();
  const { district } = useExperience();
  const mine = district ? getDistrictByName(district) : undefined;

  const items = [
    { href: "/news", icon: "📰", label: f.elderNav.news },
    { href: mine ? districtHref(mine) : "/regions", icon: "📍", label: f.elderNav.myDistrict },
    { href: "/jobs", icon: "💼", label: f.elderNav.jobs },
    { href: "/services", icon: "🏛️", label: f.elderNav.services },
    { href: "/contact", icon: "☎️", label: f.elderNav.help },
  ];

  return (
    <nav className="elder-only border-b-2 border-stone-900 bg-white dark:border-stone-300 dark:bg-stone-900" aria-label="Simple navigation">
      <ul className="site-container grid grid-cols-2 gap-2 py-3 sm:grid-cols-5">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`no-underline flex min-h-[3.5rem] items-center justify-center gap-2 rounded-lg border-2 border-stone-900 px-3 text-lg font-bold dark:border-stone-200 ${
                  active ? "bg-brand text-white" : "bg-stone-50 text-stone-900 hover:bg-brand/10 dark:bg-stone-800 dark:text-stone-50"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
