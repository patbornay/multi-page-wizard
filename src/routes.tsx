import { BrowserRouter, Routes, Route } from "react-router";
import { ApplicantWrapper } from "@/features/applicant/wrapper/ApplicantWrapper";
import { DashboardLayout } from "./features/layout/components/DashboardLayout";
import { ApplicantPersonalInfo } from "./features/applicant/personal-info/ApplicantPersonalInfoPage";
import { ApplicantHistory } from "./features/applicant/history/ApplicantHistory";
import { ApplicantSkills } from "./features/applicant/skills/ApplicantSkills";
import { ApplicantAdditionalInfo } from "./features/applicant/additional-info/ApplicantAdditionalInfo";
import { ApplicantReview } from "./features/applicant/review/ApplicantReview";
import { SubmitSuccess } from "./components/SubmitSuccess";

const RoutesWrapper = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route path="applicant" element={<ApplicantWrapper />}>
            <Route
              path="personal-info"
              element={<ApplicantPersonalInfo />}
            ></Route>
            <Route path="history" element={<ApplicantHistory />}></Route>
            <Route path="skills" element={<ApplicantSkills />}></Route>
            <Route
              path="additional-info"
              element={<ApplicantAdditionalInfo />}
            ></Route>
            <Route path="review" element={<ApplicantReview />}></Route>
          </Route>
          <Route path="success" element={<SubmitSuccess />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export { RoutesWrapper };
