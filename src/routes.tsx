import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import { EmployeeWrapper } from "@/features/employee/wrapper/Page";
import { DashboardLayout } from "./features/layout/components/DashboardLayout";
import { EmployeePersonalInfo } from "./features/employee/personal-info/EmployeePersonalInfoPage";
import { EmployeeHistory } from "./features/employee/history/EmployeeHistory";
import { EmployeeSkills } from "./features/employee/skills/EmployeeSkills";

const RoutesWrapper = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route path="employee" element={<EmployeeWrapper />}>
            <Route
              path="personal-info"
              element={<EmployeePersonalInfo />}
            ></Route>
            <Route path="history" element={<EmployeeHistory />}></Route>
            <Route path="skills" element={<EmployeeSkills />}></Route>
            <Route
              path="additional-details"
              element={<div>additional details</div>}
            ></Route>
            <Route path="review" element={<div>review</div>}></Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { RoutesWrapper };
