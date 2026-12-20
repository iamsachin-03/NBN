/** The favicon motif — cream ground, amber frame, sindoor tile, sun, NBN — drawn for next/og at any size. */
export const BRAND_COLORS = {
  cream: "#FDF6E3",
  amber: "#D97706",
  sindoor: "#C41E3A",
  saffron: "#EA580C",
  sun: "#F59E0B",
  paper: "#FBF8F3",
  lampBlack: "#14110E",
} as const;

export function BrandMark({ size, rounded = false }: { size: number; rounded?: boolean }) {
  const frame = Math.round(size * 0.05);
  const inset = Math.round(size * 0.1);
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BRAND_COLORS.cream,
        border: `${frame}px solid ${BRAND_COLORS.amber}`,
        borderRadius: rounded ? size * 0.18 : 0,
      }}
    >
      <div
        style={{
          width: size - inset * 2,
          height: size - inset * 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: size * 0.05,
          background: BRAND_COLORS.sindoor,
          border: `${Math.max(1, Math.round(size * 0.03))}px solid ${BRAND_COLORS.saffron}`,
          borderRadius: rounded ? size * 0.1 : 0,
        }}
      >
        <div style={{ width: size * 0.2, height: size * 0.2, borderRadius: "50%", background: BRAND_COLORS.sun }} />
        <div style={{ color: "white", fontSize: size * 0.24, fontWeight: 700, letterSpacing: size * 0.01, lineHeight: 1 }}>NBN</div>
      </div>
    </div>
  );
}
