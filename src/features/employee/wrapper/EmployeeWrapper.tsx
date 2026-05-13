import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";
import { Divider } from "@mui/material";
import { Stepper } from "@/features/employee/wrapper/components/Stepper";

/**
 * Wrapper for employee components provides summary dialog and stepper
 * @returns
 */
const EmployeeWrapper = () => {
  return (
    <>
      <SummaryDialog />
      <Stepper />
      <Divider sx={{ marginY: 2 }} />
      <Outlet />
    </>
  );
};

export { EmployeeWrapper };
