"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useLocale } from "@/contexts/LocaleContext";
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
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <MithilaLogo size={32} className="shrink-0" />
              <span className="font-display font-bold text-white">{t.header.brand}</span>
            </div>
            <p className="mt-3 text-sm text-stone-300">{t.footer.about}</p>
          </div>

          <div>
            <h3 className="madhubani-footer__heading">{t.footer.news}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-stone-300">
              {t.footer.newsLinks.map((l, i) => (
                <li key={l}>
                  <Link
                    href={NEWS_LINK_HREFS[i] ?? "/news"}
                    className="hover:text-amber-200"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="madhubani-footer__heading">{t.footer.services}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-stone-300">
              {serviceLinks.map((l) => {
                const i = t.footer.serviceLinks.indexOf(l);
                return (
                <li key={l}>
                  <Link
                    href={SERVICE_LINK_HREFS[i] ?? "/"}
                    className="hover:text-amber-200"
                  >
                    {l}
                  </Link>
                </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h3 className="madhubani-footer__heading">{t.footer.districts}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-300 sm:block sm:space-y-2">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link href={divisionHref(div.id)} className="font-semibold text-stone-100 hover:text-amber-200">
                    {hindi ? div.nameHi : div.name}
                  </Link>
                  <span className="hidden text-xs leading-relaxed sm:block">
                    {districtsOfDivision(div.id).map((d, i) => (
                      <span key={d.slug}>
                        {i > 0 && " · "}
                        <Link href={districtHref(d)} className="hover:text-amber-200">
                          {hindi ? d.nameHi : d.name}
                        </Link>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
              <li>
                <Link href="/patna" className="hover:text-amber-200">
                  {hindi ? "पटना (राजधानी)" : "Patna (capital)"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="madhubani-footer__heading">{t.footer.company}</h3>
            <ul className="mt-2 space-y-1.5 text-sm text-stone-300">
              {COMPANY_PAGES.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-amber-200">
                    {t.pages.footer[link.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-stone-400">{t.footer.trustNote}</p>
        </div>
        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-xs text-stone-400 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.pride}</p>
        </div>
      </div>
    </footer>
  );
}
