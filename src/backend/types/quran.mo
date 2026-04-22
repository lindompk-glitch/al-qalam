module {
  /// Revelation type of a Surah
  public type RevelationType = {
    #Meccan;
    #Medinan;
  };

  /// Surah metadata record (shared-safe, no var fields)
  public type Surah = {
    number : Nat;
    arabicName : Text;
    englishName : Text;
    ayahCount : Nat;
    revelationType : RevelationType;
  };

  /// A single Ayah (verse)
  public type Ayah = {
    number : Nat;
    arabicText : Text;
  };
};
