import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Compass, PenLine, Settings } from "lucide-react";

const NAV_ITEMS = [
  {
    to: "/",
    label: "القرآن",
    labelFr: "Coran",
    icon: BookOpen,
    ocid: "nav.quran_tab",
  },
  {
    to: "/writing",
    label: "كتابة",
    labelFr: "Écriture",
    icon: PenLine,
    ocid: "nav.writing_tab",
  },
  {
    to: "/qibla",
    label: "القبلة",
    labelFr: "Qibla",
    icon: Compass,
    ocid: "nav.qibla_tab",
  },
  {
    to: "/settings",
    label: "الإعدادات",
    labelFr: "Paramètres",
    icon: Settings,
    ocid: "nav.settings_tab",
  },
];

export function BottomNav() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  function isActive(to: string) {
    if (to === "/")
      return currentPath === "/" || currentPath.startsWith("/quran");
    return currentPath.startsWith(to);
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border flex items-stretch"
      aria-label="Navigation principale"
      data-ocid="bottom_nav"
    >
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.to);
        const Icon = item.icon;

        return (
          <Link
            key={item.to}
            to={item.to}
            className="flex-1 flex flex-col items-center justify-center gap-0.5 py-3 px-2 transition-smooth relative group"
            data-ocid={item.ocid}
            aria-label={item.label}
          >
            {/* Active glow line */}
            {active && (
              <span className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-accent rounded-full" />
            )}
            <Icon
              size={22}
              className={
                active
                  ? "text-accent"
                  : "text-muted-foreground group-hover:text-foreground transition-colors duration-200"
              }
            />
            <span
              className={`text-[10px] font-display tracking-wide ${active ? "text-accent" : "text-muted-foreground group-hover:text-foreground"} transition-colors duration-200`}
              aria-hidden="true"
            >
              {item.labelFr}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
