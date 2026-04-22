import Debug "mo:core/Debug";
import Types "../types/quran";
import Common "../types/common";

module {
  /// Returns metadata for all 114 surahs.
  public func listSurahs() : [Types.Surah] {
    Debug.todo()
  };

  /// Returns all ayahs for the given surah number.
  /// Returns empty array for surah numbers outside 1–10 MVP range.
  public func getAyahs(surahNumber : Common.SurahNumber) : [Types.Ayah] {
    Debug.todo()
  };
};
