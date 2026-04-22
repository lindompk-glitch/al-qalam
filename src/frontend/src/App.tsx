import { RouterProvider } from "@tanstack/react-router";
import { usePreferences } from "./hooks/usePreferences";
import { router } from "./router";

// Apply preferences (dark mode) at app root
function AppWithPreferences() {
  usePreferences(); // side-effect: sets dark class on <html>
  return <RouterProvider router={router} />;
}

export default function App() {
  return <AppWithPreferences />;
}
