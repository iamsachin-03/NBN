/** Madhubani logo — bold black outlines, sun, peacock, fish */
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
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        fill="#FDF6E3"
        stroke="#141414"
        strokeWidth="2"
      />
      <rect
        x="6"
        y="6"
        width="36"
        height="36"
        fill="none"
        stroke="#141414"
        strokeWidth="1.5"
      />
      <rect x="9" y="9" width="30" height="30" fill="#EA580C" stroke="#141414" strokeWidth="1.5" />
      <circle cx="24" cy="18" r="5" fill="#E8A317" stroke="#141414" strokeWidth="1.2" />
      <path
        d="M24 10v3M24 27v3M16 18h3M33 18h3M18.5 12.5l2 2M31.5 12.5l-2 2"
        stroke="#141414"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M14 34 Q20 28 24 30 T34 34"
        fill="none"
        stroke="#2D6A4F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="24" cy="36" rx="7" ry="3.5" fill="#1E4A7A" stroke="#141414" strokeWidth="1" />
      <path d="M31 36 L36 33 L36 39 Z" fill="#1E4A7A" stroke="#141414" strokeWidth="0.8" />
      <text
        x="24"
        y="22"
        textAnchor="middle"
        fill="white"
        fontSize="7"
        fontWeight="bold"
        fontFamily="system-ui, sans-serif"
        stroke="#141414"
        strokeWidth="0.3"
      >
        NBN
      </text>
    </svg>
  );
}
