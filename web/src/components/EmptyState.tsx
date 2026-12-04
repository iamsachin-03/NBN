import Link from "next/link";

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: string;
  title: string;
  body?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="madhubani-panel flex flex-col items-center gap-2 px-6 py-8 text-center">
      <span className="text-3xl" aria-hidden>
        {icon}
      </span>
      <p className="font-bold text-stone-900 dark:text-stone-100">{title}</p>
      {body && <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">{body}</p>}
      {action && (
        <Link href={action.href} className="btn-brand mt-2 px-4 py-2">
          {action.label}
        </Link>
      )}
    </div>
  );
}
