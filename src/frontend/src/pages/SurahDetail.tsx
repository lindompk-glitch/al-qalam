import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Link, useParams } from "@tanstack/react-router";
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLogo } from "../components/Layout";
import { Layout } from "../components/Layout";
import { useAyahs, useBookmark, useSurahs } from "../hooks/useQuran";
import type { Ayah } from "../types";
import { FONT_SIZE_OPTIONS, FONT_SIZE_PX } from "../types";

// ── Ayah card ───────────────────────────────────────────────────────────────

function AyahCard({
  ayah,
  surahNumber,
  fontSize,
  isBookmarked,
  onBookmark,
  isSaving,
  itemIndex,
}: {
  ayah: Ayah;
  surahNumber: bigint;
  fontSize: number;
  isBookmarked: boolean;
  onBookmark: (surah: bigint, ayah: bigint) => void;
  isSaving: boolean;
  itemIndex: number;
}) {
  const sizeStyle = { fontSize: FONT_SIZE_PX[fontSize] ?? "1.625rem" };

  return (
    <div
      data-ocid={`surah_detail.ayah.item.${itemIndex}`}
      className={`group relative py-5 px-4 rounded-xl border transition-smooth ${
        isBookmarked
          ? "border-accent/50 bg-accent/8 shadow-glow-accent"
          : "border-border/60 bg-card hover:border-accent/20 hover:bg-card/80"
      }`}
    >
      {/* Gold accent bar for bookmarked ayah */}
      {isBookmarked && (
        <div className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-accent" />
      )}

      {/* Arabic text — RTL, Amiri font */}
      <p
        className="arabic-ayah text-foreground text-right mb-3"
        dir="rtl"
        lang="ar"
        style={sizeStyle}
      >
        {ayah.arabicText}
      </p>

      {/* Footer: ayah number + bookmark */}
      <div className="flex items-center justify-between mt-1">
        <button
          type="button"
          data-ocid={`surah_detail.bookmark_ayah.${itemIndex}`}
          onClick={() => onBookmark(surahNumber, ayah.number)}
          disabled={isSaving}
          aria-label={
            isBookmarked ? "Retirer le marque-page" : "Marquer ce verset"
          }
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-body transition-smooth focus-visible:ring-2 focus-visible:ring-ring outline-none ${
            isBookmarked
              ? "bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
              : "bg-muted/60 text-muted-foreground border border-border hover:bg-accent/10 hover:text-accent hover:border-accent/30"
          }`}
        >
          {isBookmarked ? (
            <>
              <BookmarkCheck size={12} className="fill-accent" />
              <span>Marqué</span>
            </>
          ) : (
            <>
              <Bookmark size={12} />
              <span>Marquer</span>
            </>
          )}
        </button>

        <span className="text-sm text-muted-foreground font-display select-none">
          ﴿{Number(ayah.number)}﴾
        </span>
      </div>
    </div>
  );
}

// ── Main page ───────────────────────────────────────────────────────────────

export function SurahDetailPage() {
  const { surahNumber } = useParams({ from: "/quran/$surahNumber" });
  const surahNum = BigInt(surahNumber);

  const { data: surahs } = useSurahs();
  const { data: ayahs, isLoading, isError } = useAyahs(surahNum);
  const { bookmark, setBookmark, isSaving } = useBookmark();

  // fontSize: 1..4 matching FONT_SIZE_OPTIONS
  const [fontSize, setFontSize] = useState(2);

  const surah = surahs?.find((s) => s.number === surahNum);
  const prevNum = surahNum > 1n ? surahNum - 1n : null;
  const nextNum = surahNum < 114n ? surahNum + 1n : null;

  function handleBookmark(surah: bigint, ayah: bigint) {
    const alreadyThis = bookmark?.surah === surah && bookmark?.ayah === ayah;

    if (alreadyThis) {
      // toggling off — set to first ayah of surah as neutral default
      setBookmark({ surah, ayah: 0n });
      toast.success("Marque-page retiré", { duration: 3000 });
    } else {
      setBookmark({ surah, ayah });
      toast.success("Verset marqué ✦", { duration: 3000 });
    }
  }

  const currentFontLabel =
    FONT_SIZE_OPTIONS.find((o) => o.value === fontSize)?.label ?? "Normale";

  const header = (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-2.5">
        {/* Back button */}
        <Link
          to="/"
          className="text-muted-foreground hover:text-foreground transition-colors duration-200 p-1.5 rounded-lg hover:bg-muted/60 -ml-1"
          aria-label="Retour à la liste"
          data-ocid="surah_detail.back_link"
        >
          <ChevronLeft size={20} />
        </Link>

        {/* Center: logo + surah name */}
        <div className="flex-1 flex items-center gap-2 min-w-0">
          <AppLogo size={20} />
          {surah ? (
            <div className="min-w-0">
              <p className="text-sm font-display font-semibold text-foreground truncate leading-none">
                {surah.englishName}
              </p>
              <p className="text-xs text-muted-foreground font-body leading-none mt-0.5">
                Sourate {Number(surah.number)}
              </p>
            </div>
          ) : (
            <span className="text-heading-md text-foreground">Al Qalam</span>
          )}
        </div>

        {/* Arabic name in header */}
        {surah && (
          <span
            className="arabic-text text-lg text-accent shrink-0"
            dir="rtl"
            lang="ar"
          >
            {surah.arabicName}
          </span>
        )}
      </div>
    </header>
  );

  return (
    <Layout header={header}>
      <div className="py-4" data-ocid="surah_detail.page">
        {/* Surah title card */}
        {surah && (
          <div className="text-center py-6 mb-3 bg-muted/30 rounded-2xl border border-border/40">
            <h1
              className="arabic-text text-3xl text-accent"
              dir="rtl"
              lang="ar"
            >
              سُورَة {surah.arabicName}
            </h1>
            <p className="text-sm text-muted-foreground font-body mt-1">
              {surah.englishName} — {Number(surah.ayahCount)} versets
            </p>
          </div>
        )}

        {/* Basmalah (not for Surah 9) */}
        {surahNum !== 9n && (
          <div className="text-center py-4 border-y border-border/40 mb-4 bg-card">
            <p
              className="arabic-text text-xl text-foreground"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        )}

        {/* Font size controls */}
        <div
          data-ocid="surah_detail.font_size_section"
          className="flex items-center gap-3 mb-5 px-4 py-3 bg-card rounded-xl border border-border/60"
        >
          <ZoomIn size={16} className="text-muted-foreground shrink-0" />
          <span className="text-xs text-muted-foreground font-body shrink-0">
            Taille du texte
          </span>
          <div className="flex-1">
            <Slider
              data-ocid="surah_detail.font_size_slider"
              min={1}
              max={4}
              step={1}
              value={[fontSize]}
              onValueChange={([v]) => setFontSize(v)}
              aria-label="Taille de la police"
              className="w-full"
            />
          </div>
          <span className="text-xs font-body text-accent w-16 text-right shrink-0">
            {currentFontLabel}
          </span>
        </div>

        {/* Loading skeletons */}
        {isLoading && (
          <div data-ocid="surah_detail.loading_state" className="space-y-4">
            {Array.from({ length: 6 }, (_, i) => `sk-${i}`).map((k) => (
              <Skeleton key={k} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        )}

        {/* Error */}
        {isError && (
          <div
            data-ocid="surah_detail.error_state"
            className="py-16 text-center space-y-2"
          >
            <p className="text-destructive font-body font-medium">
              Impossible de charger les versets.
            </p>
            <p className="text-sm text-muted-foreground">
              Vérifiez votre connexion et réessayez.
            </p>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && ayahs?.length === 0 && (
          <div
            data-ocid="surah_detail.empty_state"
            className="py-16 text-center space-y-2"
          >
            <p className="text-muted-foreground font-body">
              Aucun verset disponible pour cette sourate.
            </p>
          </div>
        )}

        {/* Ayah cards */}
        {!isLoading && !isError && ayahs && ayahs.length > 0 && (
          <div
            data-ocid="surah_detail.ayah_list"
            className="space-y-3 animate-fade-up"
          >
            {ayahs.map((ayah: Ayah, idx: number) => (
              <AyahCard
                key={ayah.number.toString()}
                ayah={ayah}
                surahNumber={surahNum}
                fontSize={fontSize}
                isBookmarked={
                  bookmark !== null &&
                  bookmark.surah.toString() === surahNum.toString() &&
                  bookmark.ayah.toString() === ayah.number.toString()
                }
                onBookmark={handleBookmark}
                isSaving={isSaving}
                itemIndex={idx + 1}
              />
            ))}
          </div>
        )}

        {/* Surah navigation */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-border/40 pb-2">
          {prevNum ? (
            <Link
              to="/quran/$surahNumber"
              params={{ surahNumber: prevNum.toString() }}
            >
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                data-ocid="surah_detail.prev_surah_button"
              >
                <ChevronLeft size={15} />
                Précédente
              </Button>
            </Link>
          ) : (
            <div />
          )}

          {nextNum ? (
            <Link
              to="/quran/$surahNumber"
              params={{ surahNumber: nextNum.toString() }}
            >
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5"
                data-ocid="surah_detail.next_surah_button"
              >
                Suivante
                <ChevronRight size={15} />
              </Button>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </Layout>
  );
}

export default SurahDetailPage;
