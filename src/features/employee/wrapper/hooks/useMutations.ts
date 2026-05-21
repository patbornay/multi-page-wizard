import { useMutation } from "@tanstack/react-query";
import { useEmployeeAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { useEmployeeHistoryStore } from "../../history/hooks/useEmployeeHistoryStore";
import { useEmployeeSkillsStore } from "../../skills/hooks/useEmployeeSkillsStore";
import { useEmployeeReviewStore } from "../../review/hooks/useReviewStore";
import { createApplicant } from "../utils/api";
import { useEmployeePersonalInfoStore } from "../../personal-info/hooks/useEmployeePersonInfoStore";
import { showSnack } from "@/utils/showSnack";
import { getErrorMessage } from "@/utils/getErrorMessage";

const useSubmitEmployee = () => {
  const { formData: employeePersonalInfoFormData } =
    useEmployeePersonalInfoStore();
  const { formData: employeeHistoryFormData } = useEmployeeHistoryStore();
  const { formData: employeeSkillsFormData } = useEmployeeSkillsStore();
  const { formData: employeeAdditionalInfoData } =
    useEmployeeAdditionalInforStore();
  const { formData: employeeReviewFormData } = useEmployeeReviewStore();

  return useMutation({
    mutationFn: () =>
      createApplicant({
        ...employeePersonalInfoFormData,
        ...employeeHistoryFormData,
        ...employeeSkillsFormData,
        ...employeeAdditionalInfoData,
        ...employeeReviewFormData,
      }),

    onSuccess: async () => {
      showSnack("Successful");
    },
    onError: (error) => {
      showSnack(getErrorMessage(error), { variant: "error" });
    },
  });
};

export { useSubmitEmployee };
