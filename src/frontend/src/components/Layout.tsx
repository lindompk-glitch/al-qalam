import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  /** Override header content */
  header?: ReactNode;
  /** Whether to show the decorative geometric divider */
  showDivider?: boolean;
}

/** Crescent + star SVG logo */
export function AppLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      {/* Crescent */}
      <path
        d="M14 3C10.5 3 7.5 4.8 5.8 7.5C7 7.1 8.3 7 9.7 7.3C13.2 8 15.8 11 16 14.5C16.2 17.5 14.8 20.1 12.5 21.7C13 21.9 13.5 22 14 22C18.4 22 22 18.4 22 14C22 8.5 18.4 3 14 3Z"
        fill="currentColor"
        className="text-accent"
      />
      {/* Star */}
      <path
        d="M8 5L8.6 6.7H10.4L9 7.7L9.5 9.5L8 8.4L6.5 9.5L7 7.7L5.6 6.7H7.4L8 5Z"
        fill="currentColor"
        className="text-accent"
      />
    </svg>
  );
}

export function DefaultHeader() {
  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-center gap-2.5">
        <AppLogo size={26} />
        <span className="text-heading-md text-foreground tracking-wide select-none">
          Al Qalam
        </span>
      </div>
    </header>
  );
}

export function Layout({ children, header, showDivider = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {header !== undefined ? header : <DefaultHeader />}

      {showDivider && (
        <div className="flex items-center justify-center py-1 bg-card border-b border-border/50">
          <GeometricDivider />
        </div>
      )}

      <main className="flex-1 pb-20 max-w-2xl w-full mx-auto px-4">
        {children}
      </main>

      <BottomNav />

      <footer className="bg-muted/40 border-t border-border pb-20 pt-3 px-4">
        <p className="text-center text-xs text-muted-foreground font-body">
          © {new Date().getFullYear()}. Réalisé avec passion par{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

function GeometricDivider() {
  return (
    <svg
      width="120"
      height="12"
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className="opacity-50"
    >
      <line
        x1="0"
        y1="6"
        x2="45"
        y2="6"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="0.5"
      />
      <polygon
        points="55,2 60,6 65,2 60,0"
        fill="currentColor"
        className="text-accent"
        opacity="0.6"
      />
      <polygon
        points="55,10 60,6 65,10 60,12"
        fill="currentColor"
        className="text-accent"
        opacity="0.6"
      />
      <line
        x1="75"
        y1="6"
        x2="120"
        y2="6"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="0.5"
      />
    </svg>
  );
}
