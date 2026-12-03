/** Geographic coverage — North Bihar districts + Patna (state capital) */

import { NORTH_BIHAR_DISTRICT_NAMES } from "@/lib/geo";

export const NORTH_BIHAR_DISTRICTS: readonly string[] = NORTH_BIHAR_DISTRICT_NAMES;

export const PATNA_DISTRICT = "Patna";

export type NorthBiharDistrict = string;

export type CoverageDistrict = NorthBiharDistrict | typeof PATNA_DISTRICT;

export const ALL_COVERAGE_DISTRICTS: CoverageDistrict[] = [
  ...NORTH_BIHAR_DISTRICTS,
  PATNA_DISTRICT,
];
