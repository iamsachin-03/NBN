"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
import { SITE_NAME } from "@/lib/brand";
import { COMPANY_PAGES } from "@/lib/site-nav";
import { DIVISIONS, districtHref, districtsOfDivision, divisionHref } from "@/lib/geo";
import { MithilaLogo } from "./mithila/MithilaLogo";

const NEWS_LINK_HREFS = [
  "/news?category=Politics",
  "/business",
  "/patna",
  "/news?category=Agriculture",
  "/news?category=Health",
  "/news?category=Education",
];

const SERVICE_LINK_HREFS = [
  "/services",
  "/jobs",
  "/jobs",
  "/marketplace",
  "/videos",
  "/advertise",
];

export function Footer() {
  const { t, locale } = useLocale();
  const hindi = locale === "hi";
  const { data: session } = useSession();
  const isStaff = session?.user?.role === "ADMIN" || session?.user?.role === "EDITOR";
  const serviceLinks = t.footer.serviceLinks.filter((_, index) =>
    isStaff || ![1, 2, 3, 5].includes(index)
  );

  return (
    <footer className="madhubani-footer mt-0">
      <div className="madhubani-stripe" aria-hidden />
      <div className="site-container py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="shrink-0 rounded shadow-sm">
                <MithilaLogo size={32} />
              </div>
              <span className="font-bold text-white">{SITE_NAME}</span>
            </div>
            <p className="mt-3 text-sm text-orange-100/80">{t.footer.about}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-mithila-gold">{t.footer.news}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-orange-100/80">
              {t.footer.newsLinks.map((l, i) => (
                <li key={l}>
                  <Link
                    href={NEWS_LINK_HREFS[i] ?? "/news"}
                    className="hover:text-mithila-gold"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-mithila-gold">{t.footer.services}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-orange-100/80">
              {serviceLinks.map((l) => {
                const i = t.footer.serviceLinks.indexOf(l);
                return (
                <li key={l}>
                  <Link
                    href={SERVICE_LINK_HREFS[i] ?? "/"}
                    className="hover:text-mithila-gold"
                  >
                    {l}
                  </Link>
                </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-mithila-gold">{t.footer.districts}</h3>
            <ul className="mt-2 space-y-2 text-sm text-orange-100/80">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link href={divisionHref(div.id)} className="font-semibold text-orange-50 hover:text-mithila-gold">
                    {hindi ? div.nameHi : div.name}
                  </Link>
                  <span className="block text-xs leading-relaxed">
                    {districtsOfDivision(div.id).map((d, i) => (
                      <span key={d.slug}>
                        {i > 0 && " · "}
                        <Link href={districtHref(d)} className="hover:text-mithila-gold">
                          {hindi ? d.nameHi : d.name}
                        </Link>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
              <li>
                <Link href="/patna" className="hover:text-mithila-gold">
                  {hindi ? "पटना (राजधानी)" : "Patna (capital)"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-mithila-gold">{t.footer.company}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-orange-100/80">
              {COMPANY_PAGES.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-mithila-gold">
                    {t.pages.footer[link.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-orange-900/50 pt-6">
          <p className="text-center text-xs text-orange-200/80">{t.footer.trustNote}</p>
        </div>
        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-xs text-orange-200/70 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.pride}</p>
        </div>
      </div>
    </footer>
  );
}
