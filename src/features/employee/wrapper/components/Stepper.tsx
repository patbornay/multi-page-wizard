import { d } from "@/utils/dictionary";
import {
  Stepper as MuiStepper,
  Step,
  StepButton,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router";
import { usePersonalInfoStore } from "../../peronal-info/hooks/usePersonInfoStore";
import { personalInfoSchema } from "@/features/employee/peronal-info/types/schema";
import { useEmployeeHistoryStore } from "../../history/hooks/useEmployeeHistoryStore";
import { employeeHistorySchema } from "../../history/types/schema";
import { useEmployeeSkillsStore } from "../../skills/hooks/useEmployeeSkillsStore";
import { employeeSkillsSchema } from "../../skills/types/schema";

const Stepper = () => {
  const pathName = useLocation();

  // Checks for valid form data for each page
  const { formData: employeePersonalInfoFormData } = usePersonalInfoStore();
  const { success: employeePersonaInfoSuccess } = personalInfoSchema.safeParse(
    employeePersonalInfoFormData,
  );

  const { formData: employeeHistoryFormData } = useEmployeeHistoryStore();
  const { success: employeeHistorySuccess } = employeeHistorySchema.safeParse(
    employeeHistoryFormData,
  );

  const { formData: employeeSkillsFormData } = useEmployeeSkillsStore();
  const { success: employeeSkillsSuccess } = employeeSkillsSchema.safeParse(
    employeeSkillsFormData,
  );

  const steps = [
    {
      href: "/employee/personal-info",
      label: d.personalInfo,
      success: employeePersonaInfoSuccess,
    },
    {
      href: "/employee/history",
      label: d.history,
      success: employeeHistorySuccess,
    },
    {
      href: "/employee/skills",
      label: d.skills,
      success: employeeSkillsSuccess,
    },
    {
      href: "/employee/additional-info",
      label: d.additionalInfo,
      success: employeeAdditionalInfoSuccess,
    },
    {
      href: "/employee/review",
      label: d.review,
      success: employeeReviewSuccess,
    },
  ];

  const activeStep = steps.findIndex((item) => item.href === pathName);
  return <MuiStepper></MuiStepper>;
};

export { Stepper };
