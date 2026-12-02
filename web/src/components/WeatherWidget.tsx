import type { WeatherSnapshot } from "@/lib/types";

export function WeatherWidget({ snapshots }: { snapshots: WeatherSnapshot[] }) {
  return (
    <div className="rounded-xl border border-mithila-teal/20 bg-white p-4 shadow-sm">
      <h3 className="font-display text-lg font-bold text-mithila-teal">
        Weather · North Bihar
      </h3>
      <ul className="mt-3 space-y-3">
        {snapshots.map((w) => (
          <li
            key={w.district}
            className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-0"
          >
            <span className="text-sm font-medium">{w.district}</span>
            <div className="text-right text-sm">
              <span className="font-bold text-mithila-deep">{w.tempC}°C</span>
              <span className="ml-2 text-gray-500">{w.condition}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
