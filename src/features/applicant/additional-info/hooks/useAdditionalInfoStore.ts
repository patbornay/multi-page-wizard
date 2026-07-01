import {
  applicantAdditionalInfoDefaults,
  type ApplicantAdditionalInfoSchema,
} from "../types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: ApplicantAdditionalInfoSchema;
};

type Actions = {
  updateFormData: (data: ApplicantAdditionalInfoSchema) => void;
};

type Store = State & Actions;

const useApplicantAdditionalInforStore = createStore<Store>(
  (set) => ({
    formData: applicantAdditionalInfoDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "applicant-additional-info",
  },
);

export { useApplicantAdditionalInforStore as useApplicantAdditionalInforStore };
