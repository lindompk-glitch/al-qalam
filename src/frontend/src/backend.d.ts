import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Surah {
    ayahCount: bigint;
    revelationType: RevelationType;
    arabicName: string;
    englishName: string;
    number: bigint;
}
export interface Bookmark {
    ayah: AyahNumber;
    surah: SurahNumber;
}
export interface Ayah {
    arabicText: string;
    number: bigint;
}
export type AyahNumber = bigint;
export type SurahNumber = bigint;
export interface Preferences {
    darkMode: boolean;
    fontSize: bigint;
}
export enum RevelationType {
    Meccan = "Meccan",
    Medinan = "Medinan"
}
export interface backendInterface {
    getAyahs(surahNumber: SurahNumber): Promise<Array<Ayah>>;
    getBookmark(): Promise<Bookmark | null>;
    getPreferences(): Promise<Preferences>;
    listSurahs(): Promise<Array<Surah>>;
    setBookmark(bookmark: Bookmark): Promise<void>;
    setPreferences(preferences: Preferences): Promise<void>;
}
