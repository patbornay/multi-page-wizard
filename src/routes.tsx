import { BrowserRouter, Routes, Route } from "react-router";
import { ApplicantWrapper } from "@/features/employee/wrapper/ApplicantWrapper";
import { DashboardLayout } from "./features/layout/components/DashboardLayout";
import { EmployeePersonalInfo } from "./features/employee/personal-info/EmployeePersonalInfoPage";
import { EmployeeHistory } from "./features/employee/history/EmployeeHistory";
import { EmployeeSkills } from "./features/employee/skills/EmployeeSkills";
import { EmployeeAdditionalInfo } from "./features/employee/additional-info/EmployeeAdditionalInfo";
import { EmployeeReview } from "./features/employee/review/EmployeeReview";
import { SubmitSuccess } from "./components/SubmitSuccess";

const RoutesWrapper = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route path="employee" element={<ApplicantWrapper />}>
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
          <Route path="success" element={<SubmitSuccess />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { RoutesWrapper };
