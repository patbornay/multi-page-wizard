import { useMutation } from "@tanstack/react-query";
import { useApplicantAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { useApplicantHistoryStore } from "../../history/hooks/useApplicantHistoryStore";
import { useApplicantSkillsStore } from "../../skills/hooks/useApplicantSkillsStore";
import { useApplicantReviewStore } from "../../review/hooks/useReviewStore";
import { createApplicant } from "../utils/api";
import { useApplicantPersonalInfoStore } from "../../personal-info/hooks/useApplicantPersonInfoStore";
import { showSnack } from "@/utils/showSnack";
import { getErrorMessage } from "@/utils/getErrorMessage";

const useSubmitApplicant = () => {
  const { formData: applicantPersonalInfoFormData } =
    useApplicantPersonalInfoStore();
  const { formData: applicantHistoryFormData } = useApplicantHistoryStore();
  const { formData: applicantSkillsFormData } = useApplicantSkillsStore();
  const { formData: applicantAdditionalInfoData } =
    useApplicantAdditionalInforStore();
  const { formData: applicantReviewFormData } = useApplicantReviewStore();

  return useMutation({
    mutationFn: () =>
      createApplicant({
        ...applicantPersonalInfoFormData,
        ...applicantHistoryFormData,
        ...applicantSkillsFormData,
        ...applicantAdditionalInfoData,
        ...applicantReviewFormData,
      }),

    onSuccess: async () => {
      showSnack("Successful");
    },
    onError: (error) => {
      showSnack(getErrorMessage(error), { variant: "error" });
    },
  });
};

export { useSubmitApplicant };
