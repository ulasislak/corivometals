export const FOCUS_COUNTRIES = [
  "Germany",
  "Austria",
  "Netherlands",
  "Belgium",
  "Luxembourg",
] as const;

export const OTHER_COUNTRIES = [
  "France",
  "Switzerland",
  "Italy",
  "Poland",
  "Czechia",
  "Denmark",
  "Sweden",
  "Norway",
  "Finland",
  "Spain",
  "Portugal",
  "Ireland",
  "United Kingdom",
  "Other",
] as const;

export const COUNTRIES = [...FOCUS_COUNTRIES, ...OTHER_COUNTRIES] as const;

/** Legacy slug → display label for older inbox rows. New RFQs store free text. */
const LEGACY_MATERIAL_LABELS: Record<string, string> = {
  DC01: "DC01 cold-rolled steel",
  S235JR: "S235JR",
  galvanized: "Galvanized steel",
  "304": "Stainless 304",
  "316": "Stainless 316",
  "aluminium-5052": "Aluminium 5052",
};

export function materialLabel(value: string): string {
  return LEGACY_MATERIAL_LABELS[value] ?? value;
}
