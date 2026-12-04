"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";
import { DistrictSelect } from "@/components/experience/DistrictSelect";
import { DIVISIONS, divisionOfDistrict } from "@/lib/geo";

/** Division → district filter kept in the URL (`?division=&district=`) so server pages filter too. */
export function RegionFilterBar({ className = "" }: { className?: string }) {
  const { f, t, locale } = useLocale();
  const hindi = locale === "hi";
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const district = params.get("district");
  const division = params.get("division") ?? (district ? divisionOfDistrict(district)?.id ?? null : null);

  function apply(next: { division?: string | null; district?: string | null }) {
    const q = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value) q.set(key, value);
      else q.delete(key);
    }
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <div className={`grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center ${className}`} role="group" aria-label={f.regions.nav}>
      <select
        className="input-brand"
        value={division ?? ""}
        aria-label={f.regions.division}
        onChange={(e) => apply({ division: e.target.value || null, district: null })}
      >
        <option value="">{f.regions.allDivisions}</option>
        {DIVISIONS.map((d) => (
          <option key={d.id} value={d.id}>
            {d.emoji} {hindi ? d.nameHi : d.name}
          </option>
        ))}
      </select>
      <DistrictSelect
        className="input-brand"
        value={district}
        divisionFilter={division}
        placeholder={t.common.allDistricts}
        onChange={(d) => apply({ district: d, division: d ? divisionOfDistrict(d)?.id ?? null : division })}
      />
    </div>
  );
}
