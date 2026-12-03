"use client";

import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/contexts/ExperienceContext";
import { useLocale } from "@/contexts/LocaleContext";
import { LanguageToggle } from "@/components/LanguageToggle";
import { DistrictSelect } from "@/components/experience/DistrictSelect";
import { AUDIENCES, REGION_THEMES, TEXT_SCALES, type Audience, type TextScale } from "@/lib/experience";
import { divisionOfDistrict } from "@/lib/geo";

const AUDIENCE_ICON: Record<Audience, string> = { adult: "👤", kids: "🧒", elder: "👵" };
const AUDIENCE_DESC = { adult: "adultDesc", kids: "kidsDesc", elder: "elderDesc" } as const;
const TEXT_LABEL: Record<TextScale, string> = { normal: "A", large: "A+", xlarge: "A++" };

export function AccessibilityPanel() {
  const exp = useExperience();
  const { f, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const suggested = exp.district ? divisionOfDistrict(exp.district)?.theme : undefined;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="flex items-center gap-1 rounded border-2 border-stone-900 bg-white px-2 py-1 text-sm font-semibold text-stone-900 shadow-[2px_2px_0_#141414] dark:border-stone-300 dark:bg-stone-800 dark:text-stone-100"
        title={f.a11y.open}
      >
        <span aria-hidden>{AUDIENCE_ICON[exp.audience]}</span>
        <span aria-hidden className="text-xs">Aa</span>
        <span className="sr-only">{f.a11y.open}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={f.a11y.title}
          className="absolute right-0 z-[60] mt-2 w-[min(92vw,22rem)] space-y-4 rounded-lg border-2 border-stone-900 bg-white p-4 text-sm text-stone-900 shadow-[4px_4px_0_#141414] dark:border-stone-300 dark:bg-stone-900 dark:text-stone-100"
        >
          <p className="font-bold">{f.a11y.title}</p>

          <fieldset>
            <legend className="mb-1.5 text-xs font-bold uppercase tracking-wide text-stone-500">{f.a11y.audience}</legend>
            <div className="grid grid-cols-3 gap-2">
              {AUDIENCES.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={exp.audience === a}
                  onClick={() => exp.update({ audience: a })}
                  className={`rounded-md border-2 p-2 text-left transition ${
                    exp.audience === a ? "border-brand bg-brand/10" : "border-stone-200 hover:border-stone-400 dark:border-stone-700"
                  }`}
                >
                  <span className="block text-lg" aria-hidden>{AUDIENCE_ICON[a]}</span>
                  <span className="block font-semibold">{f.a11y[a]}</span>
                  <span className="block text-[11px] leading-tight text-stone-500">{f.a11y[AUDIENCE_DESC[a]]}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-wide text-stone-500">{f.a11y.textSize}</p>
              <div className="flex overflow-hidden rounded border border-stone-300 dark:border-stone-600" role="group">
                {TEXT_SCALES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={exp.text === s}
                    onClick={() => exp.update({ text: s })}
                    className={`px-3 py-1 font-semibold ${exp.text === s ? "bg-brand text-white" : ""}`}
                  >
                    {TEXT_LABEL[s]}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex cursor-pointer items-center gap-2 font-medium">
              <input
                type="checkbox"
                className="h-5 w-5 accent-current"
                checked={exp.contrast === "high"}
                onChange={(e) => exp.update({ contrast: e.target.checked ? "high" : "normal" })}
              />
              {f.a11y.contrast}
            </label>
          </div>

          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-stone-500">{f.a11y.language}</p>
            <LanguageToggle full />
          </div>

          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-wide text-stone-500">{f.a11y.myDistrict}</p>
            <DistrictSelect
              value={exp.district}
              onChange={(district) => exp.update({ district })}
              placeholder={f.a11y.chooseDistrict}
              className="input-brand w-full"
            />
            {suggested && suggested !== exp.theme && (
              <button
                type="button"
                onClick={() => exp.update({ theme: suggested })}
                className="mt-1 text-xs font-semibold text-brand underline"
              >
                {f.a11y.suggestTheme}
              </button>
            )}
          </div>

          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-stone-500">{f.a11y.theme}</p>
            <div className="grid grid-cols-2 gap-2">
              {REGION_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  aria-pressed={exp.theme === theme.id}
                  onClick={() => exp.update({ theme: theme.id })}
                  className={`flex items-center gap-2 rounded-md border-2 p-2 text-left text-xs font-semibold ${
                    exp.theme === theme.id ? "border-stone-900 dark:border-stone-100" : "border-stone-200 dark:border-stone-700"
                  }`}
                >
                  <span className="flex shrink-0" aria-hidden>
                    {theme.swatch.map((c) => (
                      <span key={c} className="h-5 w-2.5 border border-stone-900" style={{ background: c }} />
                    ))}
                  </span>
                  <span>
                    {theme.motif} {locale === "hi" ? theme.nameHi : theme.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
