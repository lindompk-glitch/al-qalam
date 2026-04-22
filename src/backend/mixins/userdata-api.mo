import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Common "../types/common";

mixin (
  bookmarks : Map.Map<Text, Common.Bookmark>,
  prefs : Map.Map<Text, Common.Preferences>,
) {
  /// Returns the current user's bookmark, or null if none has been set.
  public query func getBookmark() : async ?Common.Bookmark {
    Debug.todo()
  };

  /// Sets (or replaces) the current user's bookmark.
  public func setBookmark(bookmark : Common.Bookmark) : async () {
    Debug.todo()
  };

  /// Returns the current user's preferences (with defaults if unset).
  public query func getPreferences() : async Common.Preferences {
    Debug.todo()
  };

  /// Stores the current user's preferences.
  public func setPreferences(preferences : Common.Preferences) : async () {
    Debug.todo()
  };
};
