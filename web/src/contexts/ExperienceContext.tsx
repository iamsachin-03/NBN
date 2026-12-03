"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  EXPERIENCE_COOKIES,
  type ExperienceSettings,
} from "@/lib/experience";

type ExperienceContextValue = ExperienceSettings & {
  update: (patch: Partial<ExperienceSettings>) => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function writeCookie(name: string, value: string | null) {
  document.cookie = value
    ? `${name}=${encodeURIComponent(value)};path=/;max-age=31536000;SameSite=Lax`
    : `${name}=;path=/;max-age=0;SameSite=Lax`;
}

export function applyExperienceToDocument(s: ExperienceSettings) {
  const root = document.documentElement;
  root.dataset.audience = s.audience;
  root.dataset.regionTheme = s.theme;
  root.dataset.text = s.text;
  root.dataset.contrast = s.contrast;
}

/** Audience and district change server-filtered content, so they trigger a refresh */
const SERVER_RELEVANT: (keyof ExperienceSettings)[] = ["audience", "district"];

export function ExperienceProvider({
  initial,
  children,
}: {
  initial: ExperienceSettings;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [settings, setSettings] = useState(initial);

  const update = useCallback(
    (patch: Partial<ExperienceSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        applyExperienceToDocument(next);
        return next;
      });
      for (const key of Object.keys(patch) as (keyof ExperienceSettings)[]) {
        writeCookie(EXPERIENCE_COOKIES[key], patch[key] ?? null);
      }
      if (SERVER_RELEVANT.some((k) => k in patch)) router.refresh();
    },
    [router]
  );

  const value = useMemo(() => ({ ...settings, update }), [settings, update]);

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}
