import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { useAyahs, useSurahs } from "@/hooks/useQuran";
import { FONT_SIZE_OPTIONS, FONT_SIZE_PX } from "@/types";
import { removeTashkeel } from "@/utils/arabic";
import { ArrowRight, BookOpen, PenLine } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import type { Surah } from "../types";

// ── Surah list ──────────────────────────────────────────────────────────────

function SurahListView({
  surahs,
  isLoading,
  onSelect,
}: {
  surahs: Surah[];
  isLoading: boolean;
  onSelect: (s: Surah) => void;
}) {
  if (isLoading) {
    return (
      <div
        className="p-4 space-y-3"
        data-ocid="writing.surah_list.loading_state"
      >
        {["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8", "l9", "l10"].map(
          (k) => (
            <Skeleton key={k} className="h-14 w-full rounded-lg" />
          ),
        )}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2 pb-24" data-ocid="writing.surah_list">
      <p className="text-sm text-muted-foreground mb-4 font-body">
        Sélectionnez une sourate pour pratiquer l'écriture
      </p>
      {surahs.map((surah, idx) => (
        <button
          key={surah.number.toString()}
          type="button"
          data-ocid={`writing.surah_item.${idx + 1}`}
          onClick={() => onSelect(surah)}
          className="w-full flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:border-accent/50 hover:bg-accent/5 transition-smooth text-left group animate-fade-up"
          style={{ animationDelay: `${idx * 0.03}s` }}
        >
          {/* Number badge */}
          <span className="flex-shrink-0 w-9 h-9 rounded-full bg-muted flex items-center justify-center text-xs font-display text-accent font-semibold">
            {Number(surah.number)}
          </span>

          {/* Names */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-display text-foreground truncate">
              {surah.englishName}
            </p>
            <p className="text-xs text-muted-foreground">
              {Number(surah.ayahCount)} versets
            </p>
          </div>

          {/* Arabic name */}
          <span className="arabic-text text-base text-accent flex-shrink-0">
            {surah.arabicName}
          </span>

          <ArrowRight
            size={14}
            className="flex-shrink-0 text-muted-foreground group-hover:text-accent transition-colors duration-200"
          />
        </button>
      ))}
    </div>
  );
}

// ── Writing guide line ──────────────────────────────────────────────────────

function WritingGuideLine({ fontSize }: { fontSize: string }) {
  return (
    <div
      className="w-full border-b-2 border-dashed border-border/60 my-2"
      style={{ minHeight: `calc(${fontSize} * 2.2)` }}
      aria-hidden="true"
    />
  );
}

// ── Ayah writing view ───────────────────────────────────────────────────────

type WritingMode = "normal" | "intercale";

function SurahWritingView({
  surah,
  onBack,
}: {
  surah: Surah;
  onBack: () => void;
}) {
  const [mode, setMode] = useState<WritingMode>("normal");
  const [fontSizeLevel, setFontSizeLevel] = useState(2);
  const { data: ayahs = [], isLoading } = useAyahs(surah.number);

  const fontSize = FONT_SIZE_PX[fontSizeLevel] ?? "1.625rem";
  const sliderMax = FONT_SIZE_OPTIONS.length;

  return (
    <div className="flex flex-col min-h-full">
      {/* Surah header */}
      <div className="sticky top-0 z-10 bg-card border-b border-border px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            data-ocid="writing.back_button"
            onClick={onBack}
            className="p-1.5 rounded-md hover:bg-muted transition-colors duration-200 text-muted-foreground hover:text-foreground"
            aria-label="Retour à la liste"
          >
            <ArrowRight size={18} className="rotate-180" />
          </button>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-foreground font-semibold text-base truncate">
              {surah.englishName}
            </h2>
            <p className="text-xs text-muted-foreground">
              {Number(surah.ayahCount)} versets
            </p>
          </div>
          <span className="arabic-display text-xl text-accent">
            {surah.arabicName}
          </span>
        </div>

        {/* Controls row */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Mode toggle */}
          <div
            className="flex rounded-lg border border-border overflow-hidden flex-shrink-0"
            data-ocid="writing.mode_toggle"
          >
            <button
              type="button"
              data-ocid="writing.mode_normal"
              onClick={() => setMode("normal")}
              className={`px-3 py-1.5 text-xs font-display transition-colors duration-200 flex items-center gap-1.5 ${
                mode === "normal"
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <BookOpen size={12} />
              Normal
            </button>
            <button
              type="button"
              data-ocid="writing.mode_intercale"
              onClick={() => setMode("intercale")}
              className={`px-3 py-1.5 text-xs font-display transition-colors duration-200 flex items-center gap-1.5 ${
                mode === "intercale"
                  ? "bg-accent text-accent-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              <PenLine size={12} />
              Intercalé
            </button>
          </div>

          {/* Font size slider */}
          <div
            className="flex items-center gap-2 flex-1 min-w-[120px]"
            aria-label="Taille du texte"
          >
            <span className="text-xs text-muted-foreground flex-shrink-0">
              A
            </span>
            <Slider
              data-ocid="writing.font_size_slider"
              min={1}
              max={sliderMax}
              step={1}
              value={[fontSizeLevel]}
              onValueChange={([v]) => setFontSizeLevel(v)}
              className="flex-1"
            />
            <span className="text-base text-muted-foreground flex-shrink-0">
              A
            </span>
          </div>

          {/* Current size label */}
          <Badge variant="outline" className="text-xs flex-shrink-0">
            {FONT_SIZE_OPTIONS[fontSizeLevel - 1]?.label}
          </Badge>
        </div>
      </div>

      {/* Ayahs */}
      <div className="flex-1 p-4 pb-24" data-ocid="writing.ayah_list">
        {isLoading ? (
          <div
            className="space-y-4"
            data-ocid="writing.ayah_list.loading_state"
          >
            {["a1", "a2", "a3", "a4", "a5", "a6"].map((k) => (
              <Skeleton key={k} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {ayahs.map((ayah, idx) => {
              const displayText = removeTashkeel(ayah.arabicText);
              return (
                <div
                  key={ayah.number.toString()}
                  data-ocid={`writing.ayah_item.${idx + 1}`}
                  className="animate-fade-up"
                  style={{ animationDelay: `${idx * 0.04}s` }}
                >
                  {/* Ayah number + text */}
                  <div className="flex items-start gap-2 rtl:gap-2">
                    {/* Number badge — left side in LTR layout */}
                    <Badge
                      variant="outline"
                      className="flex-shrink-0 mt-1 text-accent border-accent/40 font-display text-xs min-w-[2rem] justify-center"
                    >
                      {Number(ayah.number)}
                    </Badge>

                    {/* Ayah text block */}
                    <p
                      className="arabic-ayah flex-1 text-right text-foreground leading-loose"
                      style={{ fontSize }}
                    >
                      {displayText}
                    </p>
                  </div>

                  {/* Writing guide line in intercalé mode */}
                  {mode === "intercale" && (
                    <WritingGuideLine fontSize={fontSize} />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Page root ───────────────────────────────────────────────────────────────

export function WritingPage() {
  const { data: surahs = [], isLoading } = useSurahs();
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);

  return (
    <Layout
      header={
        <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-2.5">
            <PenLine size={18} className="text-accent" />
            <h1 className="font-display font-semibold text-foreground text-lg">
              {selectedSurah ? selectedSurah.englishName : "Écriture"}
            </h1>
          </div>
        </header>
      }
    >
      {selectedSurah ? (
        <SurahWritingView
          surah={selectedSurah}
          onBack={() => setSelectedSurah(null)}
        />
      ) : (
        <SurahListView
          surahs={surahs}
          isLoading={isLoading}
          onSelect={setSelectedSurah}
        />
      )}
    </Layout>
  );
}

export default WritingPage;
