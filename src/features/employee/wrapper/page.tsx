import { Outlet } from "react-router";
import { SummaryDialog } from "./components/summary-dialog";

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
