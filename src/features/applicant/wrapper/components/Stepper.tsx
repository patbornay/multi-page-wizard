import { d } from "@/utils/dictionary";
import {
  Stepper as MuiStepper,
  Step,
  StepButton,
  Typography,
} from "@mui/material";
import { useLocation } from "react-router";
import { useApplicantPersonalInfoStore } from "../../personal-info/hooks/useApplicantPersonInfoStore";
import { applicantPersonalInfoSchema } from "@/features/applicant/personal-info/types/schema";
import { useApplicantHistoryStore } from "../../history/hooks/useApplicantHistoryStore";
import { applicantHistorySchema } from "../../history/types/schema";
import { useApplicantSkillsStore } from "../../skills/hooks/useApplicantSkillsStore";
import { applicantSkillsSchema } from "../../skills/types/schema";
import { useApplicantAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { applicantAdditionalInfoSchema } from "../../additional-info/types/schema";
import { useApplicantReviewStore } from "../../review/hooks/useReviewStore";
import { applicantReviewSchema } from "../../review/types/schema";

const Stepper = () => {
  const location = useLocation();

  // Checks for valid form data for each page
  const { formData: applicantPersonalInfoFormData } =
    useApplicantPersonalInfoStore();
  const { success: applicantPersonaInfoSuccess } =
    applicantPersonalInfoSchema.safeParse(applicantPersonalInfoFormData);

  const { formData: applicantHistoryFormData } = useApplicantHistoryStore();
  const { success: applicantHistorySuccess } = applicantHistorySchema.safeParse(
    applicantHistoryFormData,
  );

  const { formData: applicantSkillsFormData } = useApplicantSkillsStore();
  const { success: applicantSkillsSuccess } = applicantSkillsSchema.safeParse(
    applicantSkillsFormData,
  );

  const { formData: applicantAdditionalInfo } =
    useApplicantAdditionalInforStore();
  const { success: applicantAdditionalInfoSuccess } =
    applicantAdditionalInfoSchema.safeParse(applicantAdditionalInfo);

  const {
    formData: applicantReviewFormData,
    isSubmitted: isApplicantReviewSubmitted,
  } = useApplicantReviewStore();
  const { success: applicantReviewSuccess } = applicantReviewSchema.safeParse(
    applicantReviewFormData,
  );

  const steps = [
    {
      href: "/applicant/personal-info",
      label: d.personalInfo,
      success: applicantPersonaInfoSuccess,
    },
    {
      href: "/applicant/history",
      label: d.history,
      success: applicantHistorySuccess,
    },
    {
      href: "/applicant/skills",
      label: d.skills,
      success: applicantSkillsSuccess,
    },
    {
      href: "/applicant/additional-info",
      label: d.additionalInfo,
      success: applicantAdditionalInfoSuccess,
    },
    {
      href: "/applicant/review",
      label: d.review,
      success: applicantReviewSuccess,
    },
  ];

  const activeStep = steps.findIndex((item) => item.href === location.pathname);
  return (
    <MuiStepper nonLinear activeStep={activeStep}>
      {steps.map((step) => (
        <Step key={step.href}>
          <StepButton
            color="inherit"
            href={step.href}
            optional={
              !step.success &&
              isApplicantReviewSubmitted && (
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
