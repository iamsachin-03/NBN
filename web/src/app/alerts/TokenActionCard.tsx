"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import type { FeatureStrings } from "@/i18n/features";

type AlertStrings = FeatureStrings["alerts"];

export type TokenCardMode = "confirm" | "unsubscribe";
export type TokenCardState = "ask" | "done" | "invalid";

const COPY: Record<TokenCardMode, (a: AlertStrings) => { askTitle: string; askBody: string; button: string; doneTitle: string; doneBody: string }> = {
  confirm: (a) => ({ askTitle: a.confirmTitle, askBody: a.confirmBody, button: a.confirmButton, doneTitle: a.confirmedTitle, doneBody: a.confirmedBody }),
  unsubscribe: (a) => ({ askTitle: a.unsubTitle, askBody: a.unsubBody, button: a.unsubButton, doneTitle: a.unsubDoneTitle, doneBody: a.unsubDoneBody }),
};

/** Mutations happen only on the button's POST, so link scanners that prefetch the URL change nothing. */
export function TokenActionCard({
  mode,
  state,
  token,
  action,
  areas,
}: {
  mode: TokenCardMode;
  state: TokenCardState;
  token: string;
  action: (formData: FormData) => Promise<void>;
  areas?: string;
}) {
  const { f } = useLocale();
  const copy = COPY[mode](f.alerts);
  const icon = state === "invalid" ? "⚠️" : state === "done" ? (mode === "confirm" ? "✅" : "👋") : mode === "confirm" ? "📬" : "🔕";
  const title = state === "invalid" ? f.alerts.invalidLink : state === "done" ? copy.doneTitle : copy.askTitle;

  return (
    <section className="madhubani-panel mx-auto max-w-xl space-y-3 p-6 text-center">
      <p className="text-3xl" aria-hidden>
        {icon}
      </p>
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      {areas && state !== "invalid" && <p className="font-semibold text-mithila-earth dark:text-amber-200">{areas}</p>}
      {state === "ask" && (
        <form action={action} className="space-y-3">
          <p className="text-stone-600 dark:text-stone-400">{copy.askBody}</p>
          <input type="hidden" name="token" value={token} />
          <button type="submit" className="btn-brand px-6 py-2.5">
            {copy.button}
          </button>
        </form>
      )}
      {state === "done" && <p className="text-stone-600 dark:text-stone-400">{copy.doneBody}</p>}
      {(state === "invalid" || (state === "done" && mode === "unsubscribe")) && (
        <Link href="/alerts" className="btn-brand inline-block px-5 py-2">
          {f.alerts.subscribeAgain}
        </Link>
      )}
    </section>
  );
}
