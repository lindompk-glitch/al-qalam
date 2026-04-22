import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, Bookmark as BookmarkIcon } from "lucide-react";
import { motion } from "motion/react";
import { AppLogo } from "../components/Layout";
import { Layout } from "../components/Layout";
import { useBookmark, useSurahs } from "../hooks/useQuran";
import { RevelationType } from "../types";
import type { Surah } from "../types";

function QuranHeader() {
  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
        <AppLogo size={24} />
        <span className="text-heading-md text-foreground flex-1">Al Qalam</span>
        <span
          className="arabic-text text-lg text-accent shrink-0"
          dir="rtl"
          lang="ar"
        >
          القرآن الكريم
        </span>
      </div>
    </header>
  );
}

function SurahCardSkeleton({ index }: { index: number }) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
      <div className="flex-1 space-y-2 min-w-0">
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-3.5 w-1/3" />
      </div>
      <Skeleton className="w-24 h-7 rounded-md" />
      <Skeleton className="w-6 h-6 rounded-full" />
    </div>
  );
}

function SurahCard({
  surah,
  index,
  isCurrentBookmark,
}: {
  surah: Surah;
  index: number;
  isCurrentBookmark: boolean;
}) {
  const isMeccan = surah.revelationType === RevelationType.Meccan;
  const num = Number(surah.number);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: Math.min(index * 0.025, 0.55) }}
    >
      <Link
        to="/quran/$surahNumber"
        params={{ surahNumber: surah.number.toString() }}
        data-ocid={`surah_list.item.${index}`}
      >
        <Card
          className={`flex items-center gap-3.5 px-4 py-3.5 cursor-pointer border transition-smooth hover:shadow-md hover:border-accent/30 group ${
            isCurrentBookmark
              ? "border-accent/50 bg-accent/5"
              : "border-border bg-card hover:bg-card/80"
          }`}
        >
          {/* Number circle */}
          <div
            className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center border text-sm font-display font-semibold transition-colors ${
              isCurrentBookmark
                ? "bg-accent/20 border-accent/40 text-accent"
                : "bg-muted border-border text-muted-foreground group-hover:text-accent group-hover:border-accent/40 group-hover:bg-accent/10"
            }`}
          >
            {num}
          </div>

          {/* Names + meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-body-lg font-display text-foreground truncate group-hover:text-accent transition-colors duration-200">
                {surah.englishName}
              </span>
              {isCurrentBookmark && (
                <BookmarkIcon
                  size={12}
                  className="text-accent fill-accent shrink-0"
                  aria-label="Marque-page actuel"
                />
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge
                variant="outline"
                className={`text-[10px] px-1.5 py-0 font-body ${
                  isMeccan
                    ? "border-accent/40 text-accent bg-accent/5"
                    : "border-primary/40 text-primary bg-primary/5"
                }`}
              >
                {isMeccan ? "Mecquoise" : "Médinoise"}
              </Badge>
              <span className="text-xs text-muted-foreground font-body">
                {Number(surah.ayahCount)} versets
              </span>
            </div>
          </div>

          {/* Arabic name — large, RTL, Amiri */}
          <span
            className="arabic-text text-2xl text-accent shrink-0 leading-none"
            dir="rtl"
            lang="ar"
          >
            {surah.arabicName}
          </span>
        </Card>
      </Link>
    </motion.div>
  );
}

export function QuranListPage() {
  const { data: surahs, isLoading, isError } = useSurahs();
  const { bookmark } = useBookmark();

  return (
    <Layout header={<QuranHeader />}>
      <div className="py-4" data-ocid="surah_list.page">
        {/* Basmala hero */}
        <div className="text-center py-7 mb-2 bg-muted/30 rounded-2xl border border-border/40">
          <p className="arabic-display text-foreground" dir="rtl" lang="ar">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="text-sm text-muted-foreground mt-2 font-body italic">
            Au nom de Dieu, le Clément, le Miséricordieux
          </p>
        </div>

        {/* Count label */}
        <div className="flex items-center gap-2 px-1 py-3 border-b border-border/50 mb-3">
          <BookOpen size={15} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground font-body">
            {isLoading
              ? "Chargement des sourates…"
              : isError
                ? "Erreur de chargement"
                : `${surahs?.length ?? 0} sourates`}
          </span>
        </div>

        {/* Error */}
        {isError && (
          <div
            data-ocid="surah_list.error_state"
            className="py-16 text-center space-y-2"
          >
            <p className="text-destructive font-body font-medium">
              Impossible de charger les sourates.
            </p>
            <p className="text-sm text-muted-foreground">
              Vérifiez votre connexion et réessayez.
            </p>
          </div>
        )}

        {/* Skeletons */}
        {isLoading && (
          <div data-ocid="surah_list.loading_state" className="space-y-2">
            {Array.from({ length: 12 }, (_, i) => `sk-${i}`).map((k, i) => (
              <SurahCardSkeleton key={k} index={i} />
            ))}
          </div>
        )}

        {/* Empty */}
        {!isLoading && !isError && surahs?.length === 0 && (
          <div
            data-ocid="surah_list.empty_state"
            className="py-20 text-center space-y-3"
          >
            <BookOpen
              size={40}
              className="text-muted-foreground mx-auto opacity-50"
            />
            <p className="text-heading-md text-muted-foreground">
              Aucune sourate disponible
            </p>
          </div>
        )}

        {/* Surah cards */}
        {!isLoading && !isError && surahs && surahs.length > 0 && (
          <div data-ocid="surah_list.list" className="space-y-2">
            {surahs.map((surah, idx) => (
              <SurahCard
                key={surah.number.toString()}
                surah={surah}
                index={idx + 1}
                isCurrentBookmark={
                  bookmark !== null &&
                  bookmark.surah.toString() === surah.number.toString()
                }
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default QuranListPage;
