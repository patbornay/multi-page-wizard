import {
  employeeAdditionalInfoDefaults,
  type EmployeeAdditionalInfoSchema,
} from "../types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: EmployeeAdditionalInfoSchema;
};

type Actions = {
  updateFormData: (data: EmployeeAdditionalInfoSchema) => void;
};

type Store = State & Actions;

const useEmployeeAdditionalInforStore = createStore<Store>(
  (set) => ({
    formData: employeeAdditionalInfoDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "employee-additional-info",
  },
);

export { useEmployeeAdditionalInforStore };
