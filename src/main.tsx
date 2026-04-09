import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RoutesWrapper } from "./Routes";
import { ThemeProvider } from "./features/layout/components/ThemeSelectProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConfirmProvider } from "./features/confirm/components/ConfirmProvider";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <ThemeProvider>
          {/* <ConfirmProvider TODO to get EmployeePersonalInfo working */}
          <ConfirmProvider>
            <RoutesWrapper />
          </ConfirmProvider>
        </ThemeProvider>
      </LocalizationProvider>
    </QueryClientProvider>
  </StrictMode>,
);
