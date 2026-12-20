import type { ReactNode } from "react";

export function PageHero({
  title,
  subtitle,
  hindi,
  children,
}: {
  title: string;
  subtitle: string;
  hindi?: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-card bg-hero-mithila p-6 text-white md:p-8">
      <div className="motif-coil-field text-white" aria-hidden />
      <div className="relative">
        {hindi && hindi !== title && (
          <p className="text-sm font-medium text-white/80">{hindi}</p>
        )}
        <h1 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-white/85">{subtitle}</p>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
