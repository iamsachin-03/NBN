"use client";

import { useState, type FormEvent } from "react";
import type { AlertChannel } from "@prisma/client";
import { useLocale } from "@/contexts/LocaleContext";
import { ALERT_CONSENT_TEXT, type AlertLanguage } from "@/lib/alerts/consent";
import { DIVISIONS, districtLabel, districtsOfDivision } from "@/lib/geo";

const MAX_DISTRICTS = 30;

type Outcome =
  | { kind: "idle" }
  | { kind: "pending"; devConfirmUrl?: string }
  | { kind: "already_active" }
  | { kind: "error"; message: string };

function Choice({ checked, onChange, name, label }: { checked: boolean; onChange: () => void; name: string; label: string }) {
  return (
    <label className={`header-pill cursor-pointer ${checked ? "!border-brand !bg-brand !text-white" : ""}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
      {label}
    </label>
  );
}

export function AlertsForm({ channels, initialDistricts }: { channels: AlertChannel[]; initialDistricts: string[] }) {
  const { f, locale } = useLocale();
  const a = f.alerts;
  const hi = locale === "hi";
  const [districts, setDistricts] = useState<string[]>(initialDistricts);
  const [channel, setChannel] = useState<AlertChannel | undefined>(channels.includes("WHATSAPP") ? "WHATSAPP" : channels[0]);
  const [address, setAddress] = useState("");
  const [frequency, setFrequency] = useState<"DAILY" | "WEEKLY">("DAILY");
  const [language, setLanguage] = useState<AlertLanguage>(hi ? "hi" : "en");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>({ kind: "idle" });

  function toggle(name: string) {
    setDistricts((cur) => (cur.includes(name) ? cur.filter((d) => d !== name) : cur.length < MAX_DISTRICTS ? [...cur, name] : cur));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!channel) return;
    setBusy(true);
    try {
      const res = await fetch("/api/alerts/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ channel, address, districts, frequency, language, consent }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) setOutcome({ kind: "error", message: json.error ?? "Something went wrong." });
      else if (json.status === "already_active") setOutcome({ kind: "already_active" });
      else setOutcome({ kind: "pending", devConfirmUrl: json.devConfirmUrl });
    } finally {
      setBusy(false);
    }
  }

  if (outcome.kind === "pending" || outcome.kind === "already_active") {
    return (
      <section className="madhubani-panel mx-auto max-w-xl space-y-3 p-6 text-center" aria-live="polite">
        <p className="text-3xl" aria-hidden>
          {outcome.kind === "pending" ? "📬" : "✅"}
        </p>
        <h1 className="font-display text-2xl font-bold">{outcome.kind === "pending" ? a.pendingTitle : a.confirmedTitle}</h1>
        <p className="text-stone-600 dark:text-stone-400">{outcome.kind === "pending" ? a.pendingBody : a.alreadyActive}</p>
        {outcome.kind === "pending" && outcome.devConfirmUrl && (
          <p className="break-all rounded-lg bg-amber-50 p-3 text-left text-xs text-amber-900">
            {a.devConfirm} <a href={outcome.devConfirmUrl} className="font-semibold underline">{outcome.devConfirmUrl}</a>
          </p>
        )}
      </section>
    );
  }

  return (
    <form onSubmit={(e) => void submit(e)} className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100 md:text-3xl">{a.title}</h1>
        <p className="text-stone-600 dark:text-stone-400">{a.intro}</p>
      </header>

      {channels.length === 0 ? (
        <p className="madhubani-panel p-4 text-center text-stone-700">{a.unavailable}</p>
      ) : (
        <>
          <fieldset className="madhubani-panel space-y-3 p-4">
            <legend className="px-1 font-bold">{a.districts}</legend>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              {a.districtsHint}{" "}
              <strong>{districts.length === 0 ? a.allDistricts : `${districts.length} ✓`}</strong>
            </p>
            {DIVISIONS.map((division) => (
              <div key={division.id} className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-mithila-earth dark:text-amber-200">
                  {hi ? division.nameHi : division.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {districtsOfDivision(division.id).map((d) => {
                    const on = districts.includes(d.name);
                    return (
                      <button
                        key={d.name}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(d.name)}
                        className={`header-pill ${on ? "!border-brand !bg-brand !text-white" : ""}`}
                      >
                        {districtLabel(d.name, hi)}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </fieldset>

          <fieldset className="madhubani-panel grid gap-4 p-4 sm:grid-cols-2">
            <legend className="px-1 font-bold">{a.channel}</legend>
            <div className="space-y-2 sm:col-span-2">
              <div className="flex flex-wrap gap-2">
                {channels.map((c) => (
                  <Choice key={c} name="channel" checked={channel === c} onChange={() => setChannel(c)} label={c === "EMAIL" ? a.email : a.whatsapp} />
                ))}
              </div>
              <label className="block text-sm">
                <span className="font-medium">{channel === "EMAIL" ? a.emailLabel : a.phoneLabel}</span>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  type={channel === "EMAIL" ? "email" : "tel"}
                  inputMode={channel === "EMAIL" ? "email" : "tel"}
                  autoComplete={channel === "EMAIL" ? "email" : "tel"}
                  placeholder={channel === "EMAIL" ? "you@example.com" : "98XXXXXXXX"}
                  className="input-brand mt-1 w-full"
                />
              </label>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">{a.frequency}</p>
              <div className="flex flex-wrap gap-2">
                <Choice name="frequency" checked={frequency === "DAILY"} onChange={() => setFrequency("DAILY")} label={a.daily} />
                <Choice name="frequency" checked={frequency === "WEEKLY"} onChange={() => setFrequency("WEEKLY")} label={a.weekly} />
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">{a.language}</p>
              <div className="flex flex-wrap gap-2">
                <Choice name="language" checked={language === "hi"} onChange={() => setLanguage("hi")} label="हिंदी" />
                <Choice name="language" checked={language === "en"} onChange={() => setLanguage("en")} label="English" />
              </div>
            </div>
          </fieldset>

          <label className="flex items-start gap-3 text-sm text-stone-700 dark:text-stone-300">
            <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4" />
            <span>{ALERT_CONSENT_TEXT[language]}</span>
          </label>

          {outcome.kind === "error" && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {outcome.message}
            </p>
          )}

          <button type="submit" disabled={busy || !consent || !channel} className="btn-brand w-full py-3 text-base disabled:opacity-60 sm:w-auto sm:px-8">
            {busy ? a.sending : a.submit}
          </button>
        </>
      )}
    </form>
  );
}
