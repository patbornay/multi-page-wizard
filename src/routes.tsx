import { BrowserRouter, Routes, Route } from "react-router";
import { EmployeeWrapper } from "@/features/employee/wrapper/EmployeeWrapper";
import { DashboardLayout } from "./features/layout/components/DashboardLayout";
import { EmployeePersonalInfo } from "./features/employee/personal-info/EmployeePersonalInfoPage";
import { EmployeeHistory } from "./features/employee/history/EmployeeHistory";
import { EmployeeSkills } from "./features/employee/skills/EmployeeSkills";
import { EmployeeAdditionalInfo } from "./features/employee/additional-info/EmployeeAdditionalInfo";
import { EmployeeReview } from "./features/employee/review/EmployeeReview";
import { EmployeeSuccess } from "./features/employee/success/EmployeeSuccess";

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
              path="additional-info"
              element={<EmployeeAdditionalInfo />}
            ></Route>
            <Route path="review" element={<EmployeeReview />}></Route>
          </Route>
          <Route path="success" element={<EmployeeSuccess />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { RoutesWrapper };
