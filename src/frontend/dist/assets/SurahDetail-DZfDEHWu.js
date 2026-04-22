import { u as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-CX4NpX9J.js";
import { B as Button } from "./button-C2mbM_h5.js";
import { S as Slider } from "./slider-CDRSJJoe.js";
import { u as ue } from "./index-Bmp_olm1.js";
import { c as createLucideIcon, A as AppLogo, L as Layout } from "./Layout-B1rvHcYX.js";
import { u as useSurahs, b as useAyahs, a as useBookmark } from "./useQuran-DDpgwiCV.js";
import { F as FONT_SIZE_OPTIONS, a as FONT_SIZE_PX } from "./index-CNOHMf45.js";
import { B as Bookmark } from "./bookmark-OSsoW5gw.js";
import "./index-VGLBUysb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
function AyahCard({
  ayah,
  surahNumber,
  fontSize,
  isBookmarked,
  onBookmark,
  isSaving,
  itemIndex
}) {
  const sizeStyle = { fontSize: FONT_SIZE_PX[fontSize] ?? "1.625rem" };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `surah_detail.ayah.item.${itemIndex}`,
      className: `group relative py-5 px-4 rounded-xl border transition-smooth ${isBookmarked ? "border-accent/50 bg-accent/8 shadow-glow-accent" : "border-border/60 bg-card hover:border-accent/20 hover:bg-card/80"}`,
      children: [
        isBookmarked && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "arabic-ayah text-foreground text-right mb-3",
            dir: "rtl",
            lang: "ar",
            style: sizeStyle,
            children: ayah.arabicText
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `surah_detail.bookmark_ayah.${itemIndex}`,
              onClick: () => onBookmark(surahNumber, ayah.number),
              disabled: isSaving,
              "aria-label": isBookmarked ? "Retirer le marque-page" : "Marquer ce verset",
              className: `flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body transition-smooth focus-visible:ring-2 focus-visible:ring-ring outline-none ${isBookmarked ? "bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30" : "bg-muted/60 text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent hover:border-accent/30"}`,
              children: isBookmarked ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { size: 12, className: "fill-accent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Marqué" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 12 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Marquer" })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground font-display select-none", children: [
            "﴿",
            Number(ayah.number),
            "﴾"
          ] })
        ] })
      ]
    }
  );
}
function SurahDetailPage() {
  var _a;
  const { surahNumber } = useParams({ from: "/quran/$surahNumber" });
  const surahNum = BigInt(surahNumber);
  const { data: surahs } = useSurahs();
  const { data: ayahs, isLoading, isError } = useAyahs(surahNum);
  const { bookmark, setBookmark, isSaving } = useBookmark();
  const [fontSize, setFontSize] = reactExports.useState(2);
  const surah = surahs == null ? void 0 : surahs.find((s) => s.number === surahNum);
  const prevNum = surahNum > 1n ? surahNum - 1n : null;
  const nextNum = surahNum < 114n ? surahNum + 1n : null;
  function handleBookmark(surah2, ayah) {
    const alreadyThis = (bookmark == null ? void 0 : bookmark.surah) === surah2 && (bookmark == null ? void 0 : bookmark.ayah) === ayah;
    if (alreadyThis) {
      setBookmark({ surah: surah2, ayah: 0n });
      ue.success("Marque-page retiré", { duration: 3e3 });
    } else {
      setBookmark({ surah: surah2, ayah });
      ue.success("Verset marqué ✦", { duration: 3e3 });
    }
  }
  const currentFontLabel = ((_a = FONT_SIZE_OPTIONS.find((o) => o.value === fontSize)) == null ? void 0 : _a.label) ?? "Normale";
  const header = /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 bg-card border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 h-14 flex items-center gap-2.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "text-muted-foreground hover:text-foreground transition-colors duration-200 p-1.5 rounded-lg hover:bg-muted/60 -ml-1",
        "aria-label": "Retour à la liste",
        "data-ocid": "surah_detail.back_link",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 20 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex items-center gap-2 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AppLogo, { size: 20 }),
      surah ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground truncate leading-none", children: surah.englishName }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body leading-none mt-0.5", children: [
          "Sourate ",
          Number(surah.number)
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-heading-md text-foreground", children: "Al Qalam" })
    ] }),
    surah && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "arabic-text text-lg text-accent shrink-0",
        dir: "rtl",
        lang: "ar",
        children: surah.arabicName
      }
    )
  ] }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { header, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-4", "data-ocid": "surah_detail.page", children: [
    surah && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-6 mb-3 bg-muted/30 rounded-2xl border border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h1",
        {
          className: "arabic-text text-3xl text-accent",
          dir: "rtl",
          lang: "ar",
          children: [
            "سُورَة ",
            surah.arabicName
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground font-body mt-1", children: [
        surah.englishName,
        " — ",
        Number(surah.ayahCount),
        " versets"
      ] })
    ] }),
    surahNum !== 9n && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center py-4 border-y border-border/40 mb-4 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "arabic-text text-xl text-foreground",
        dir: "rtl",
        lang: "ar",
        children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "surah_detail.font_size_section",
        className: "flex items-center gap-3 mb-5 px-4 py-3 bg-card rounded-xl border border-border/60",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { size: 16, className: "text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-body shrink-0", children: "Taille du texte" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Slider,
            {
              "data-ocid": "surah_detail.font_size_slider",
              min: 1,
              max: 4,
              step: 1,
              value: [fontSize],
              onValueChange: ([v]) => setFontSize(v),
              "aria-label": "Taille de la police",
              className: "w-full"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body text-accent w-16 text-right shrink-0", children: currentFontLabel })
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "surah_detail.loading_state", className: "space-y-4", children: Array.from({ length: 6 }, (_, i) => `sk-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-xl" }, k)) }),
    isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "surah_detail.error_state",
        className: "py-16 text-center space-y-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive font-body font-medium", children: "Impossible de charger les versets." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Vérifiez votre connexion et réessayez." })
        ]
      }
    ),
    !isLoading && !isError && (ayahs == null ? void 0 : ayahs.length) === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "surah_detail.empty_state",
        className: "py-16 text-center space-y-2",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body", children: "Aucun verset disponible pour cette sourate." })
      }
    ),
    !isLoading && !isError && ayahs && ayahs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "surah_detail.ayah_list",
        className: "space-y-3 animate-fade-up",
        children: ayahs.map((ayah, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AyahCard,
          {
            ayah,
            surahNumber: surahNum,
            fontSize,
            isBookmarked: bookmark !== null && bookmark.surah.toString() === surahNum.toString() && bookmark.ayah.toString() === ayah.number.toString(),
            onBookmark: handleBookmark,
            isSaving,
            itemIndex: idx + 1
          },
          ayah.number.toString()
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-8 pt-4 border-t border-border/40 pb-2", children: [
      prevNum ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/quran/$surahNumber",
          params: { surahNumber: prevNum.toString() },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5",
              "data-ocid": "surah_detail.prev_surah_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 15 }),
                "Précédente"
              ]
            }
          )
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
      nextNum ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/quran/$surahNumber",
          params: { surahNumber: nextNum.toString() },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5",
              "data-ocid": "surah_detail.next_surah_button",
              children: [
                "Suivante",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 15 })
              ]
            }
          )
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", {})
    ] })
  ] }) });
}
export {
  SurahDetailPage,
  SurahDetailPage as default
};
