import {
  applicantHistorySchemaDefaults,
  type ApplicantHistorySchema,
} from "@/features/applicant/history/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: ApplicantHistorySchema;
};

type Actions = {
  updateFormData: (data: State["formData"]) => void;
};

type Store = State & Actions;

const useApplicantHistoryStore = createStore<Store>(
  (set) => ({
    formData: applicantHistorySchemaDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "applicant-history-store",
  },
);

export { useApplicantHistoryStore };
