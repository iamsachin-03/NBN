"use client";

import { SessionProvider } from "next-auth/react";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ExperienceProvider } from "@/contexts/ExperienceContext";
import type { ExperienceSettings } from "@/lib/experience";

export function Providers({
  experience,
  children,
}: {
  experience: ExperienceSettings;
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <ExperienceProvider initial={experience}>
          <LocaleProvider>{children}</LocaleProvider>
        </ExperienceProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
