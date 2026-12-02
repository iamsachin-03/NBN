import type { PollOption } from "@/lib/types";

export function LivePoll({ options }: { options: PollOption[] }) {
  const total = options.reduce((s, o) => s + o.votes, 0);

  return (
    <div className="rounded-xl border border-mithila-indigo/20 bg-white p-4 shadow-sm">
      <h3 className="font-display text-lg font-bold text-mithila-indigo">
        Live poll
      </h3>
      <p className="mt-1 text-sm text-gray-600">
        What should North Bihar focus on next?
      </p>
      <ul className="mt-4 space-y-3">
        {options.map((opt) => {
          const pct = total ? Math.round((opt.votes / total) * 100) : 0;
          return (
            <li key={opt.id}>
              <button
                type="button"
                className="w-full text-left"
                aria-label={`Vote for ${opt.label}`}
              >
                <div className="flex justify-between text-sm">
                  <span>{opt.label}</span>
                  <span className="font-medium text-mithila-crimson">{pct}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-100">
                  <div
                    className="h-2 rounded-full bg-mithila-crimson transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-gray-400">{total.toLocaleString("en-IN")} votes · MVP demo</p>
    </div>
  );
}
