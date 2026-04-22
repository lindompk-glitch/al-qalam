module {
  /// Surah number (1–114)
  public type SurahNumber = Nat;

  /// Ayah number within a surah (1-based)
  public type AyahNumber = Nat;

  /// A user bookmark pointing to a specific ayah
  public type Bookmark = {
    surah : SurahNumber;
    ayah : AyahNumber;
  };

  /// User display preferences
  public type Preferences = {
    fontSize : Nat;
    darkMode : Bool;
  };
};
