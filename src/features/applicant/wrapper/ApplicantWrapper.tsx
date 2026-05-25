import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";
import { Divider } from "@mui/material";
import { Stepper } from "@/features/applicant/wrapper/components/Stepper";

/**
 * Wrapper for applicant components provides summary dialog and stepper
 * @returns
 */
const ApplicantWrapper = () => {
  return (
    <>
      <SummaryDialog />
      <Stepper />
      <Divider sx={{ marginY: 2 }} />
      <Outlet />
    </>
  );
};

export { ApplicantWrapper };
