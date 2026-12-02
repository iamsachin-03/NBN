import type { ReactNode } from "react";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/brand";

interface AdBannerProps {
  slot: string;
  title?: string;
  variant?: "banner" | "sidebar" | "inline";
  className?: string;
  children?: ReactNode;
}

export function AdBanner({
  slot,
  title = "Advertisement",
  variant = "banner",
  className = "",
  children,
}: AdBannerProps) {
  const base =
    "relative overflow-hidden rounded-xl border-2 border-dashed border-mithila-gold/40 bg-gradient-to-br from-amber-50 to-orange-50";

  const sizes = {
    banner: "min-h-[90px] p-4",
    sidebar: "min-h-[250px] p-4",
    inline: "min-h-[120px] p-4",
  };

  return (
    <aside
      className={`${base} ${sizes[variant]} ${className}`}
      data-ad-slot={slot}
      aria-label={`Advertisement: ${slot}`}
    >
      <div className="absolute right-2 top-2 text-[10px] font-medium uppercase tracking-wider text-mithila-earth/50">
        Ad · {slot}
      </div>
      {children ?? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-xs font-medium text-mithila-earth/70">{title}</p>
          <p className="mt-1 text-sm font-semibold text-mithila-saffron">
            Reach North Bihar — {SITE_NAME} · {SITE_DOMAIN}/advertise
          </p>
        </div>
      )}
    </aside>
  );
}
