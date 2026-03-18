import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";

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
      <div>stepper</div>
      <div>divider</div>
      <Outlet />
    </>
  );
};

export { Page as EmployeeWrapper };
