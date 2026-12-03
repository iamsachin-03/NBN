"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { DIVISIONS, districtsOfDivision } from "@/lib/geo";

export function DistrictSelect({
  value,
  onChange,
  placeholder,
  className,
  divisionFilter,
}: {
  value: string | null;
  onChange: (district: string | null) => void;
  placeholder: string;
  className?: string;
  /** Limit options to one division */
  divisionFilter?: string | null;
}) {
  const { locale } = useLocale();
  const hindi = locale === "hi";
  const divisions = divisionFilter ? DIVISIONS.filter((d) => d.id === divisionFilter) : DIVISIONS;

  return (
    <select
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value || null)}
      className={className}
      aria-label={placeholder}
    >
      <option value="">{placeholder}</option>
      {divisions.map((div) => (
        <optgroup key={div.id} label={hindi ? div.nameHi : div.name}>
          {districtsOfDivision(div.id).map((d) => (
            <option key={d.slug} value={d.name}>
              {hindi ? d.nameHi : d.name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
