import type { backendInterface, Surah, Ayah, Bookmark, Preferences } from "../backend";
import { RevelationType } from "../backend";

export const mockBackend: backendInterface = {
  listSurahs: async (): Promise<Array<Surah>> => [
    {
      number: BigInt(1),
      arabicName: "الفاتحة",
      englishName: "Al-Fatiha",
      ayahCount: BigInt(7),
      revelationType: RevelationType.Meccan,
    },
    {
      number: BigInt(2),
      arabicName: "البقرة",
      englishName: "Al-Baqara",
      ayahCount: BigInt(286),
      revelationType: RevelationType.Medinan,
    },
    {
      number: BigInt(3),
      arabicName: "آل عمران",
      englishName: "Ali 'Imran",
      ayahCount: BigInt(200),
      revelationType: RevelationType.Medinan,
    },
    {
      number: BigInt(4),
      arabicName: "النساء",
      englishName: "An-Nisa",
      ayahCount: BigInt(176),
      revelationType: RevelationType.Medinan,
    },
    {
      number: BigInt(5),
      arabicName: "المائدة",
      englishName: "Al-Ma'ida",
      ayahCount: BigInt(120),
      revelationType: RevelationType.Medinan,
    },
    {
      number: BigInt(36),
      arabicName: "يس",
      englishName: "Ya-Sin",
      ayahCount: BigInt(83),
      revelationType: RevelationType.Meccan,
    },
    {
      number: BigInt(112),
      arabicName: "الإخلاص",
      englishName: "Al-Ikhlas",
      ayahCount: BigInt(4),
      revelationType: RevelationType.Meccan,
    },
    {
      number: BigInt(114),
      arabicName: "الناس",
      englishName: "An-Nas",
      ayahCount: BigInt(6),
      revelationType: RevelationType.Meccan,
    },
  ],

  getAyahs: async (surahNumber: bigint): Promise<Array<Ayah>> => {
    if (surahNumber === BigInt(1)) {
      return [
        { number: BigInt(1), arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" },
        { number: BigInt(2), arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ" },
        { number: BigInt(3), arabicText: "الرَّحْمَٰنِ الرَّحِيمِ" },
        { number: BigInt(4), arabicText: "مَالِكِ يَوْمِ الدِّينِ" },
        { number: BigInt(5), arabicText: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ" },
        { number: BigInt(6), arabicText: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ" },
        { number: BigInt(7), arabicText: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ" },
      ];
    }
    return [
      { number: BigInt(1), arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" },
      { number: BigInt(2), arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ" },
    ];
  },

  getBookmark: async (): Promise<Bookmark | null> => ({
    surah: BigInt(1),
    ayah: BigInt(1),
  }),

  getPreferences: async (): Promise<Preferences> => ({
    darkMode: true,
    fontSize: BigInt(18),
  }),

  setBookmark: async (): Promise<void> => undefined,
  setPreferences: async (): Promise<void> => undefined,
};
