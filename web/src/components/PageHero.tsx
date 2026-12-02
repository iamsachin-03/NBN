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
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-900 via-brand to-orange-500 p-6 text-white shadow-lg md:p-8">
      <div
        className="absolute inset-0 mithila-pattern opacity-30"
        aria-hidden
      />
      <div className="relative">
        {hindi && (
          <p className="text-sm font-medium text-orange-100/90">{hindi}</p>
        )}
        <h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-orange-50/90">{subtitle}</p>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
}
