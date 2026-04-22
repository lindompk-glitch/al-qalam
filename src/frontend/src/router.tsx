import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-load pages for code splitting
const QuranListPage = lazy(() =>
  import("./pages/QuranList").then((m) => ({ default: m.QuranListPage })),
);
const SurahDetailPage = lazy(() =>
  import("./pages/SurahDetail").then((m) => ({ default: m.SurahDetailPage })),
);
const QiblaPage = lazy(() =>
  import("./pages/Qibla").then((m) => ({ default: m.QiblaPage })),
);
const SettingsPage = lazy(() =>
  import("./pages/Settings").then((m) => ({ default: m.SettingsPage })),
);
const WritingPage = lazy(() =>
  import("./pages/Writing").then((m) => ({ default: m.WritingPage })),
);

function PageSuspense() {
  return (
    <div className="p-4 space-y-3">
      {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((k) => (
        <Skeleton key={k} className="h-12 w-full rounded-lg" />
      ))}
    </div>
  );
}

// Root route — renders layout outlet
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageSuspense />}>
      <Outlet />
    </Suspense>
  ),
});

const quranListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <QuranListPage />,
});

const surahDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/quran/$surahNumber",
  component: () => <SurahDetailPage />,
});

const qiblaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/qibla",
  component: () => <QiblaPage />,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: () => <SettingsPage />,
});

const writingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/writing",
  component: () => <WritingPage />,
});

const routeTree = rootRoute.addChildren([
  quranListRoute,
  surahDetailRoute,
  qiblaRoute,
  settingsRoute,
  writingRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
