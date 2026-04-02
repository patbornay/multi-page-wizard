import { d } from "@/utils/dictionary";
import {
  Stepper as MuiStepper,
  Step,
  StepButton,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router";
import { useEmployeePersonalInfoStore } from "../../peronal-info/hooks/useEmployeePersonInfoStore";
import { employeePersonalInfoSchema } from "@/features/employee/peronal-info/types/schema";
import { useEmployeeHistoryStore } from "../../history/hooks/useEmployeeHistoryStore";
import { employeeHistorySchema } from "../../history/types/schema";
import { useEmployeeSkillsStore } from "../../skills/hooks/useEmployeeSkillsStore";
import { employeeSkillsSchema } from "../../skills/types/schema";
import { useEmployeeAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { employeeAdditionalInfoSchema } from "../../additional-info/types/schema";
import { useEmployeeReviewStore } from "../../review/hooks/useReviewStore";
import { employeeReviewSchema } from "../../review/types/schema";

const Stepper = () => {
  const location = useLocation();

  // Checks for valid form data for each page
  const { formData: employeePersonalInfoFormData } =
    useEmployeePersonalInfoStore();
  const { success: employeePersonaInfoSuccess } =
    employeePersonalInfoSchema.safeParse(employeePersonalInfoFormData);

  const { formData: employeeHistoryFormData } = useEmployeeHistoryStore();
  const { success: employeeHistorySuccess } = employeeHistorySchema.safeParse(
    employeeHistoryFormData,
  );

  const { formData: employeeSkillsFormData } = useEmployeeSkillsStore();
  const { success: employeeSkillsSuccess } = employeeSkillsSchema.safeParse(
    employeeSkillsFormData,
  );

  const { formData: employeeAdditionalInfo } =
    useEmployeeAdditionalInforStore();
  const { success: employeeAdditionalInfoSuccess } =
    employeeAdditionalInfoSchema.safeParse(employeeAdditionalInfo);

  const {
    formData: employeeReviewFormData,
    isSubmitted: isEmployeeReviewSubmitted,
  } = useEmployeeReviewStore();
  const { success: employeeReviewSuccess } = employeeReviewSchema.safeParse(
    employeeReviewFormData,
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

  const activeStep = steps.findIndex((item) => item.href === location.pathname);
  console.log("steps", steps);
  return (
    <MuiStepper nonLinear activeStep={activeStep}>
      {steps.map((step) => (
        <Step key={step.href}>
          <StepButton
            color="inherit"
            href={step.href}
            optional={
              !step.success &&
              isEmployeeReviewSubmitted && (
                <Typography variant="caption" color="error">
                  {d.invalidFormData}
                </Typography>
              )
            }
          >
            {step.label}
          </StepButton>
        </Step>
      ))}
    </MuiStepper>
  );
};

export { Stepper };
