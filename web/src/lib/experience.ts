/** Reader experience settings — audience mode, region theme, text size, contrast, home district. */
import type { RegionThemeId } from "@/lib/geo";

export type Audience = "adult" | "kids" | "elder";
export type TextScale = "normal" | "large" | "xlarge";
export type Contrast = "normal" | "high";

export const AUDIENCES: Audience[] = ["adult", "kids", "elder"];
export const TEXT_SCALES: TextScale[] = ["normal", "large", "xlarge"];

export const REGION_THEMES: {
  id: RegionThemeId;
  name: string;
  nameHi: string;
  motif: string;
  swatch: [string, string, string];
}[] = [
  { id: "mithila", name: "Mithila · Madhubani", nameHi: "मिथिला · मधुबनी", motif: "🐟", swatch: ["#ea580c", "#1e4a7a", "#e8a317"] },
  { id: "bhojpur-champaran", name: "Bhojpur · Champaran", nameHi: "भोजपुर · चंपारण", motif: "🌿", swatch: ["#b45309", "#312e81", "#65a30d"] },
  { id: "kosi-seemanchal", name: "Kosi · Seemanchal", nameHi: "कोसी · सीमांचल", motif: "🌊", swatch: ["#0e7490", "#166534", "#f5f5f4"] },
  { id: "tirhut", name: "Tirhut · Vajji", nameHi: "तिरहुत · वज्जि", motif: "🍒", swatch: ["#be123c", "#4d7c0f", "#a8a29e"] },
];

export const DEFAULT_REGION_THEME: RegionThemeId = "mithila";

export const EXPERIENCE_COOKIES = {
  audience: "nbn_audience",
  theme: "nbn_region_theme",
  text: "nbn_text",
  contrast: "nbn_contrast",
  district: "nbn_district",
} as const;

/** Categories kept out of feeds in kids mode */
export const KIDS_HIDDEN_CATEGORIES = ["Crime", "Politics"];

export type ExperienceSettings = {
  audience: Audience;
  theme: RegionThemeId;
  text: TextScale;
  contrast: Contrast;
  district: string | null;
};

export function parseExperience(read: (name: string) => string | undefined): ExperienceSettings {
  const audience = read(EXPERIENCE_COOKIES.audience);
  const theme = read(EXPERIENCE_COOKIES.theme);
  const text = read(EXPERIENCE_COOKIES.text);
  const contrast = read(EXPERIENCE_COOKIES.contrast);
  const district = read(EXPERIENCE_COOKIES.district);
  return {
    audience: AUDIENCES.includes(audience as Audience) ? (audience as Audience) : "adult",
    theme: REGION_THEMES.some((t) => t.id === theme) ? (theme as RegionThemeId) : DEFAULT_REGION_THEME,
    text: TEXT_SCALES.includes(text as TextScale) ? (text as TextScale) : "normal",
    contrast: contrast === "high" ? "high" : "normal",
    district: district ? decodeURIComponent(district) : null,
  };
}
