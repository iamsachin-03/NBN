/** Geographic coverage — North Bihar districts + Patna (state capital) */

export const NORTH_BIHAR_DISTRICTS = [
  "Muzaffarpur",
  "Sitamarhi",
  "Sheohar",
  "East Champaran",
  "West Champaran",
  "Vaishali",
  "Samastipur",
  "Darbhanga",
  "Madhubani",
  "Saharsa",
  "Madhepura",
  "Supaul",
  "Begusarai",
  "Khagaria",
  "Purnia",
  "Katihar",
  "Araria",
  "Kishanganj",
] as const;

export const PATNA_DISTRICT = "Patna";

export type NorthBiharDistrict = (typeof NORTH_BIHAR_DISTRICTS)[number];

export type CoverageDistrict = NorthBiharDistrict | typeof PATNA_DISTRICT;

export const ALL_COVERAGE_DISTRICTS: CoverageDistrict[] = [
  ...NORTH_BIHAR_DISTRICTS,
  PATNA_DISTRICT,
];
