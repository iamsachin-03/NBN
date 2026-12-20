/** Brand mark — a sun over a fish on the region's pigment, drawn to stay legible at 24 px */
export function MithilaLogo({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
    >
      <rect x="1" y="1" width="46" height="46" rx="11" fill="rgb(var(--brand-rgb))" />
      <circle cx="24" cy="17" r="6" fill="var(--haldi)" />
      <path
        d="M24 6.5v2.5M24 25v2.5M13.5 17h2.5M32 17h2.5M16.6 9.6l1.8 1.8M31.4 9.6l-1.8 1.8"
        stroke="var(--haldi)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M11 34.5c4.5-4.6 12.5-4.6 18 0-5.5 4.6-13.5 4.6-18 0Z"
        fill="#fbf8f3"
      />
      <path d="M29 34.5l7.5-4.5v9Z" fill="#fbf8f3" />
      <circle cx="16" cy="33.6" r="1.2" fill="rgb(var(--brand-rgb))" />
    </svg>
  );
}
