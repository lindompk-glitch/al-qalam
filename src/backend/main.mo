import Map "mo:core/Map";
import Common "types/common";
import QuranMixin "mixins/quran-api";
import UserDataMixin "mixins/userdata-api";

actor {
  /// Per-user bookmarks keyed by principal text
  let bookmarks = Map.empty<Text, Common.Bookmark>();

  /// Per-user preferences keyed by principal text
  let prefs = Map.empty<Text, Common.Preferences>();

  include QuranMixin();
  include UserDataMixin(bookmarks, prefs);
};
