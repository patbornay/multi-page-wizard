import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RoutesWrapper } from "./routes";
import { ThemeProvider } from "./features/layout/components/ThemeSelectProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RoutesWrapper />
    </ThemeProvider>
  </StrictMode>,
);
