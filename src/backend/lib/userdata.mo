import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Common "../types/common";

module {
  /// Retrieves the bookmark for a user (by principal text key), or null if none.
  public func getBookmark(
    bookmarks : Map.Map<Text, Common.Bookmark>,
    userId : Text,
  ) : ?Common.Bookmark {
    Debug.todo()
  };

  /// Stores or replaces the bookmark for a user.
  public func setBookmark(
    bookmarks : Map.Map<Text, Common.Bookmark>,
    userId : Text,
    bookmark : Common.Bookmark,
  ) {
    Debug.todo()
  };

  /// Retrieves preferences for a user, returning defaults if not yet set.
  public func getPreferences(
    prefs : Map.Map<Text, Common.Preferences>,
    userId : Text,
  ) : Common.Preferences {
    Debug.todo()
  };

  /// Stores or replaces preferences for a user.
  public func setPreferences(
    prefs : Map.Map<Text, Common.Preferences>,
    userId : Text,
    preferences : Common.Preferences,
  ) {
    Debug.todo()
  };
};
