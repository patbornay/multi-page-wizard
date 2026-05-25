import {
  applicantReviewDefaults,
  type ApplicantReviewSchema,
} from "@/features/applicant/review/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: ApplicantReviewSchema;
  isSubmitted: boolean;
};

type Actions = {
  updateFormData: (data: State["formData"]) => void;
  updateIsSubmitted: (isSubmitted: State["isSubmitted"]) => void;
  updateFieldData: <K extends keyof ApplicantReviewSchema>(
    field: K,
    data: ApplicantReviewSchema[K],
  ) => void;
};

type Store = State & Actions;

const useApplicantReviewStore = createStore<Store>(
  (set) => ({
    formData: applicantReviewDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
    isSubmitted: false,
    updateIsSubmitted: (isSubmitted) =>
      set((state) => {
        state.isSubmitted = isSubmitted;
      }),
    updateFieldData: (field, data) =>
      set((state) => {
        state.formData[field] = data;
      }),
  }),
  {
    name: "applicant-review-store",
  },
);

export { useApplicantReviewStore, type ApplicantReviewSchema };
