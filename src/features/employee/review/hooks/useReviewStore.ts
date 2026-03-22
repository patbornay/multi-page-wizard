import {
  employeeReviewDefaults,
  type EmployeeReviewSchema,
} from "@/features/employee/review/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: EmployeeReviewSchema;
  isSubmitted: boolean;
};

type Actions = {
  updateFormData: (data: State["formData"]) => void;
  updateIsSubmitted: (isSubmitted: State["isSubmitted"]) => void;
  updateFieldData: <K extends keyof EmployeeReviewSchema>(
    field: K,
    data: EmployeeReviewSchema[K],
  ) => void;
};

type Store = State & Actions;

const useEmployeeReviewStore = createStore<Store>(
  (set) => ({
    formData: employeeReviewDefaults,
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
    name: "employee-review-store",
  },
);

export { useEmployeeReviewStore, type EmployeeReviewSchema };
