import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-CX4NpX9J.js";
import { B as Badge } from "./badge-CNPGb4yW.js";
import { S as Slider } from "./slider-CDRSJJoe.js";
import { u as useSurahs, b as useAyahs } from "./useQuran-DDpgwiCV.js";
import { F as FONT_SIZE_OPTIONS, a as FONT_SIZE_PX } from "./index-CNOHMf45.js";
import { c as createLucideIcon, L as Layout, P as PenLine, B as BookOpen } from "./Layout-B1rvHcYX.js";
import "./index-VGLBUysb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function removeTashkeel(text) {
  return text.replace(
    /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g,
    ""
  );
}
function SurahListView({
  surahs,
  isLoading,
  onSelect
}) {
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "p-4 space-y-3",
        "data-ocid": "writing.surah_list.loading_state",
        children: ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8", "l9", "l10"].map(
          (k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2 pb-24", "data-ocid": "writing.surah_list", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4 font-body", children: "Sélectionnez une sourate pour pratiquer l'écriture" }),
    surahs.map((surah, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `writing.surah_item.${idx + 1}`,
        onClick: () => onSelect(surah),
        className: "w-full flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:border-accent/50 hover:bg-accent/5 transition-smooth text-left group animate-fade-up",
        style: { animationDelay: `${idx * 0.03}s` },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 w-9 h-9 rounded-full bg-muted flex items-center justify-center text-xs font-display text-accent font-semibold", children: Number(surah.number) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display text-foreground truncate", children: surah.englishName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              Number(surah.ayahCount),
              " versets"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-text text-base text-accent flex-shrink-0", children: surah.arabicName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArrowRight,
            {
              size: 14,
              className: "flex-shrink-0 text-muted-foreground group-hover:text-accent transition-colors duration-200"
            }
          )
        ]
      },
      surah.number.toString()
    ))
  ] });
}
function WritingGuideLine({ fontSize }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-full border-b-2 border-dashed border-border/60 my-2",
      style: { minHeight: `calc(${fontSize} * 2.2)` },
      "aria-hidden": "true"
    }
  );
}
function SurahWritingView({
  surah,
  onBack
}) {
  var _a;
  const [mode, setMode] = reactExports.useState("normal");
  const [fontSizeLevel, setFontSizeLevel] = reactExports.useState(2);
  const { data: ayahs = [], isLoading } = useAyahs(surah.number);
  const fontSize = FONT_SIZE_PX[fontSizeLevel] ?? "1.625rem";
  const sliderMax = FONT_SIZE_OPTIONS.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 bg-card border-b border-border px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "writing.back_button",
            onClick: onBack,
            className: "p-1.5 rounded-md hover:bg-muted transition-colors duration-200 text-muted-foreground hover:text-foreground",
            "aria-label": "Retour à la liste",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18, className: "rotate-180" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-foreground font-semibold text-base truncate", children: surah.englishName }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            Number(surah.ayahCount),
            " versets"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "arabic-display text-xl text-accent", children: surah.arabicName })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex rounded-lg border border-border overflow-hidden flex-shrink-0",
            "data-ocid": "writing.mode_toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "writing.mode_normal",
                  onClick: () => setMode("normal"),
                  className: `px-3 py-1.5 text-xs font-display transition-colors duration-200 flex items-center gap-1.5 ${mode === "normal" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 12 }),
                    "Normal"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "writing.mode_intercale",
                  onClick: () => setMode("intercale"),
                  className: `px-3 py-1.5 text-xs font-display transition-colors duration-200 flex items-center gap-1.5 ${mode === "intercale" ? "bg-accent text-accent-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 12 }),
                    "Intercalé"
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 flex-1 min-w-[120px]",
            "aria-label": "Taille du texte",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: "A" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Slider,
                {
                  "data-ocid": "writing.font_size_slider",
                  min: 1,
                  max: sliderMax,
                  step: 1,
                  value: [fontSizeLevel],
                  onValueChange: ([v]) => setFontSizeLevel(v),
                  className: "flex-1"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-muted-foreground flex-shrink-0", children: "A" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs flex-shrink-0", children: (_a = FONT_SIZE_OPTIONS[fontSizeLevel - 1]) == null ? void 0 : _a.label })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-4 pb-24", "data-ocid": "writing.ayah_list", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "space-y-4",
        "data-ocid": "writing.ayah_list.loading_state",
        children: ["a1", "a2", "a3", "a4", "a5", "a6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, k))
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ayahs.map((ayah, idx) => {
      const displayText = removeTashkeel(ayah.arabicText);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `writing.ayah_item.${idx + 1}`,
          className: "animate-fade-up",
          style: { animationDelay: `${idx * 0.04}s` },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 rtl:gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "flex-shrink-0 mt-1 text-accent border-accent/40 font-display text-xs min-w-[2rem] justify-center",
                  children: Number(ayah.number)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "arabic-ayah flex-1 text-right text-foreground leading-loose",
                  style: { fontSize },
                  children: displayText
                }
              )
            ] }),
            mode === "intercale" && /* @__PURE__ */ jsxRuntimeExports.jsx(WritingGuideLine, { fontSize })
          ]
        },
        ayah.number.toString()
      );
    }) }) })
  ] });
}
function WritingPage() {
  const { data: surahs = [], isLoading } = useSurahs();
  const [selectedSurah, setSelectedSurah] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      header: /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 bg-card border-b border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 h-14 flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { size: 18, className: "text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-semibold text-foreground text-lg", children: selectedSurah ? selectedSurah.englishName : "Écriture" })
      ] }) }),
      children: selectedSurah ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        SurahWritingView,
        {
          surah: selectedSurah,
          onBack: () => setSelectedSurah(null)
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        SurahListView,
        {
          surahs,
          isLoading,
          onSelect: setSelectedSurah
        }
      )
    }
  );
}
export {
  WritingPage,
  WritingPage as default
};
