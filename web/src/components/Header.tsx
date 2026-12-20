"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { BreakingTicker } from "./BreakingTicker";
import { MithilaLogo } from "./mithila/MithilaLogo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { AccessibilityPanel } from "./experience/AccessibilityPanel";
import { ElderNav } from "./experience/ElderNav";
import { AccountMenu } from "./header/AccountMenu";
import { MainNav } from "./header/MainNav";
import { MobileMenu } from "./header/MobileMenu";
import { SearchButton } from "./header/SearchButton";
import { useExperience } from "@/contexts/ExperienceContext";
import { districtHref, districtLabel, getDistrictByName } from "@/lib/geo";

export function Header() {
  const { t, f, locale } = useLocale();
  const { district } = useExperience();
  const myDistrict = district ? getDistrictByName(district) : undefined;

  return (
    <>
      <header className="madhubani-header sticky top-0 z-50">
        <div className="madhubani-stripe" aria-hidden />
        <div className="madhubani-header__bar">
          <div className="site-container flex items-center justify-between gap-3 py-2 sm:py-3">
            <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <MithilaLogo size={40} />
              </div>
              <div className="min-w-0">
                <div className="truncate font-display text-base font-extrabold leading-tight text-ink sm:text-lg">
                  {t.header.brand}
                </div>
                <div className="hidden truncate text-xs font-medium text-mithila-earth dark:text-amber-200/80 sm:block">
                  {t.header.tagline}
                </div>
              </div>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              {myDistrict && (
                <Link
                  href={districtHref(myDistrict)}
                  className="header-control hidden px-2.5 text-xs font-semibold lg:inline-flex"
                  title={f.a11y.myDistrict}
                >
                  📍 {districtLabel(myDistrict.name, locale === "hi")}
                </Link>
              )}
              <SearchButton />
              <AccessibilityPanel />
              <div className="hidden items-center gap-2 sm:flex">
                <ThemeToggle />
                <LanguageToggle />
                <AccountMenu />
              </div>
              <MobileMenu />
            </div>
          </div>
        </div>
        <MainNav />
      </header>
      <ElderNav />
      <BreakingTicker />
    </>
  );
}
