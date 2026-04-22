export type { Surah, Ayah, Bookmark, Preferences } from "../backend";
export { RevelationType } from "../backend";

// Re-export convenience aliases
export type SurahNumber = bigint;
export type AyahNumber = bigint;

// UI-only types
export interface FontSizeOption {
  value: number;
  label: string;
}

export const FONT_SIZE_OPTIONS: FontSizeOption[] = [
  { value: 1, label: "Petite" },
  { value: 2, label: "Normale" },
  { value: 3, label: "Grande" },
  { value: 4, label: "Très grande" },
];

export const FONT_SIZE_PX: Record<number, string> = {
  1: "1.25rem",
  2: "1.625rem",
  3: "2rem",
  4: "2.5rem",
};
