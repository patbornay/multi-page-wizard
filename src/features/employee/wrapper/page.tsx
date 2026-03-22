import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";
import { Divider, Stepper } from "@mui/material";

interface SomeForm {
  selectedOption: string;
  multiSelectedOption: string[];
}

const countryOptions = [
  { label: "Australia", value: "au" },
  { label: "United Kingdom", value: "uk" },
  { label: "United States", value: "us" },
];

/**
 * Wrapper for employee components
 * @returns
 */
const Page = () => {
  return (
    <>
      <SummaryDialog />
      <Stepper />
      <Divider sx={{ marginY: 2 }} />
      <Outlet />
    </>
  );
};

export { Page as EmployeeWrapper };
