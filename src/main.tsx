import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RoutesWrapper } from "./Routes";
import { ThemeProvider } from "./features/layout/components/ThemeSelectProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {/* <ConfirmProvider TODO to get EmployeePersonalInfo working */}
        <RoutesWrapper />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
