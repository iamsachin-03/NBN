"use client";

import { useState } from "react";
import { HISTORY_QUIZ, HISTORY_UI as UI } from "@/data/history-atlas";
import { usePick } from "@/components/culture/shared";

export function HistoryQuiz() {
  const pick = usePick();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const score = HISTORY_QUIZ.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div className="rounded-2xl border-4 border-amber-300 bg-amber-50 p-5 dark:bg-stone-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-2xl font-bold">🧭 {pick(UI.quiz)}</h2>
        <span className="rounded-full bg-amber-300 px-3 py-1 text-sm font-bold text-stone-900">
          {pick(UI.score)}: {score}/{HISTORY_QUIZ.length}
        </span>
      </div>
      <ol className="mt-4 space-y-5">
        {HISTORY_QUIZ.map((q, i) => {
          const picked = answers[q.id];
          const done = picked !== undefined;
          return (
            <li key={q.id}>
              <p className="text-lg font-bold">
                {i + 1}. {pick(q.q)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.options.map((o, k) => {
                  const state = !done ? "" : k === q.answer ? "border-green-600 bg-green-100 text-green-900" : k === picked ? "border-red-500 bg-red-50 text-red-800" : "opacity-60";
                  return (
                    <button
                      key={k}
                      type="button"
                      disabled={done}
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: k }))}
                      className={`rounded-full border-2 border-stone-300 bg-white px-4 py-2 text-base font-semibold dark:bg-stone-800 ${state}`}
                    >
                      {pick(o)}
                    </button>
                  );
                })}
              </div>
              {done && (
                <p className="mt-2 text-sm font-semibold" role="status">
                  {picked === q.answer ? `🎉 ${pick(UI.correct)}` : pick(UI.tryAgain)} {pick(q.explain)}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
