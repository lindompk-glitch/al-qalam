import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { BookOpen, Info, Moon, Star, Sun, Type } from "lucide-react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { usePreferences } from "../hooks/usePreferences";
import { FONT_SIZE_OPTIONS } from "../types";

const APP_VERSION = "1.0.0";

const APP_DESCRIPTION =
  "Al Qalam est une application de lecture et d'étude du Coran. " +
  "Accédez à toutes les sourates et versets, gérez vos marque-pages, " +
  "et personnalisez votre expérience de lecture.";

const SPIRITUAL_QUOTE = {
  arabic: "ٱقۡرَأۡ بِٱسۡمِ رَبِّكَ ٱلَّذِي خَلَقَ",
  transliteration: "Iqraʾ bismi rabbika alladhī khalaq",
  translation: "Lis, au nom de ton Seigneur qui a créé.",
  reference: "Sourate Al-ʿAlaq (96:1)",
};

export function SettingsPage() {
  const { preferences, setPreferences, isSaving } = usePreferences();

  function toggleDarkMode(val: boolean) {
    setPreferences({ ...preferences, darkMode: val });
    toast.success(val ? "Mode sombre activé" : "Mode clair activé", {
      duration: 2000,
    });
  }

  function setFontSize(size: number) {
    setPreferences({ ...preferences, fontSize: BigInt(size) });
  }

  const currentFontSize = Number(preferences.fontSize);

  return (
    <Layout>
      <div className="py-6 space-y-8 animate-fade-up" data-ocid="settings.page">
        {/* Page header */}
        <div className="space-y-1">
          <h1 className="text-heading-lg text-foreground">Paramètres</h1>
          <p className="arabic-text text-lg text-accent" dir="rtl" lang="ar">
            الإعدادات
          </p>
        </div>

        <Separator />

        {/* Appearance section */}
        <section className="space-y-4" data-ocid="settings.appearance_section">
          <h2 className="text-heading-md text-foreground flex items-center gap-2">
            <Sun size={18} className="text-accent" />
            Apparence
          </h2>

          <div className="bg-card rounded-xl border border-border p-4 space-y-4 shadow-subtle">
            {/* Dark mode toggle */}
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5 min-w-0">
                <Label
                  htmlFor="dark-mode-switch"
                  className="text-body-lg cursor-pointer"
                >
                  Mode sombre
                </Label>
                <p className="text-xs text-muted-foreground">
                  Recommandé pour la lecture prolongée
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Sun size={14} className="text-muted-foreground" />
                <Switch
                  id="dark-mode-switch"
                  checked={preferences.darkMode}
                  onCheckedChange={toggleDarkMode}
                  disabled={isSaving}
                  aria-label="Activer le mode sombre"
                  data-ocid="settings.dark_mode_switch"
                />
                <Moon size={14} className="text-muted-foreground" />
              </div>
            </div>
          </div>
        </section>

        {/* Typography section */}
        <section className="space-y-4" data-ocid="settings.typography_section">
          <h2 className="text-heading-md text-foreground flex items-center gap-2">
            <Type size={18} className="text-accent" />
            Taille du texte arabe
          </h2>

          <div className="bg-card rounded-xl border border-border p-4 space-y-4 shadow-subtle">
            <div className="grid grid-cols-2 gap-2">
              {FONT_SIZE_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  onClick={() => setFontSize(opt.value)}
                  className={`px-4 py-3 rounded-lg border transition-smooth text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    currentFontSize === opt.value
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border bg-background text-foreground hover:border-accent/40"
                  }`}
                  data-ocid={`settings.font_size_option.${opt.value}`}
                  aria-pressed={currentFontSize === opt.value}
                >
                  <span className="text-sm font-display block mb-1">
                    {opt.label}
                  </span>
                  <span
                    className="arabic-text text-foreground leading-snug"
                    style={{ fontSize: `calc(${opt.value} * 0.4rem + 0.8rem)` }}
                  >
                    بسم الله
                  </span>
                </button>
              ))}
            </div>

            {/* Live preview */}
            <div className="mt-2 p-4 rounded-lg bg-background border border-border/50">
              <p className="text-xs text-muted-foreground mb-3 font-display">
                Aperçu :
              </p>
              <p
                className="arabic-ayah text-foreground text-right"
                dir="rtl"
                lang="ar"
                style={{
                  fontSize: `${1.25 + (currentFontSize - 1) * 0.35}rem`,
                }}
              >
                إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* Spiritual quote section */}
        <section className="space-y-4" data-ocid="settings.quote_section">
          <h2 className="text-heading-md text-foreground flex items-center gap-2">
            <Star size={18} className="text-accent" />
            Pensée du jour
          </h2>

          <div className="bg-card rounded-xl border border-border overflow-hidden shadow-subtle">
            {/* Decorative accent bar */}
            <div className="h-1 w-full bg-gradient-to-r from-accent/60 via-accent to-accent/60" />
            <div className="p-5 space-y-4">
              {/* Arabic verse */}
              <p
                className="arabic-display text-foreground text-right leading-[1.9]"
                dir="rtl"
                lang="ar"
              >
                {SPIRITUAL_QUOTE.arabic}
              </p>
              {/* Transliteration */}
              <p className="text-xs text-muted-foreground italic text-center font-body">
                {SPIRITUAL_QUOTE.transliteration}
              </p>
              <Separator />
              {/* French translation */}
              <p className="text-body-sm text-foreground text-center font-body leading-relaxed">
                « {SPIRITUAL_QUOTE.translation} »
              </p>
              <p className="text-xs text-accent text-center font-display font-semibold tracking-wide">
                {SPIRITUAL_QUOTE.reference}
              </p>
            </div>
          </div>
        </section>

        <Separator />

        {/* App info section */}
        <section className="space-y-4" data-ocid="settings.app_info_section">
          <h2 className="text-heading-md text-foreground flex items-center gap-2">
            <BookOpen size={18} className="text-accent" />À propos de
            l'application
          </h2>

          <div className="bg-card rounded-xl border border-border p-4 space-y-4 shadow-subtle">
            {/* App identity */}
            <div className="flex items-center gap-3 pb-3 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <span className="arabic-text text-accent text-xl leading-none">
                  ق
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-body-lg font-display font-semibold text-foreground">
                  Al Qalam
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  Version {APP_VERSION}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-body-sm text-muted-foreground leading-relaxed">
              {APP_DESCRIPTION}
            </p>

            {/* Details grid */}
            <div className="space-y-2 pt-1">
              {[
                { label: "Texte coranique", value: "Hafs ʿan ʿĀṣim" },
                { label: "Police arabe", value: "Amiri" },
                { label: "Langue", value: "Français / العربية" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex justify-between items-center gap-4"
                >
                  <span className="text-body-sm text-muted-foreground">
                    {label}
                  </span>
                  <span className="text-body-sm text-foreground font-display font-medium">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legal / info row */}
        <div
          className="rounded-xl border border-border bg-muted/30 p-4"
          data-ocid="settings.legal_section"
        >
          <div className="flex items-start gap-3">
            <Info size={16} className="text-muted-foreground mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed font-body">
              Al Qalam est conçu pour faciliter la lecture et l'étude du Coran.
              Le contenu coranique est fourni à titre éducatif et spirituel
              uniquement. Construit avec amour sur{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-2 hover:text-accent/80 transition-colors"
              >
                caffeine.ai
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
