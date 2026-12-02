/**
 * Mithila region heritage — North Bihar (Tirhut, Mithila, Seemanchal).
 * Madhubani (Mithila) painting palette: vermillion, indigo, saffron, leaf green,
 * sun yellow, and bold black outlines on cream/white.
 */
export const MITHILA_PALETTE = {
  vermillion: "#C41E3A",
  crimson: "#9B1830",
  indigo: "#1E3A5F",
  indigoDeep: "#312E81",
  saffron: "#EA580C",
  sun: "#F59E0B",
  gold: "#D97706",
  leaf: "#15803D",
  leafLight: "#22C55E",
  line: "#1C1917",
  cream: "#FDF6E3",
  parchment: "#FAF7F2",
  earth: "#78350F",
} as const;

export type HeritagePillarId =
  | "madhubani"
  | "maithili"
  | "chhath"
  | "music"
  | "makhana"
  | "kohbar";

export const HERITAGE_PILLAR_IDS: HeritagePillarId[] = [
  "madhubani",
  "maithili",
  "chhath",
  "music",
  "makhana",
  "kohbar",
];

/** Motif keys map to CSS accent classes in MithilaHeritageGrid */
export const HERITAGE_PILLAR_META: Record<
  HeritagePillarId,
  { emoji: string; accent: string }
> = {
  madhubani: { emoji: "🎨", accent: "mithila-accent-vermillion" },
  maithili: { emoji: "📜", accent: "mithila-accent-indigo" },
  chhath: { emoji: "🌅", accent: "mithila-accent-saffron" },
  music: { emoji: "🎵", accent: "mithila-accent-indigo" },
  makhana: { emoji: "🫘", accent: "mithila-accent-leaf" },
  kohbar: { emoji: "🪔", accent: "mithila-accent-sun" },
};
