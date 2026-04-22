import Debug "mo:core/Debug";
import QuranTypes "../types/quran";
import Common "../types/common";

mixin () {
  /// Returns metadata for all 114 surahs.
  public query func listSurahs() : async [QuranTypes.Surah] {
    Debug.todo()
  };

  /// Returns all ayahs for the given surah number.
  /// Returns an empty array for surahs outside the MVP range (1–10).
  public query func getAyahs(surahNumber : Common.SurahNumber) : async [QuranTypes.Ayah] {
    Debug.todo()
  };
};
