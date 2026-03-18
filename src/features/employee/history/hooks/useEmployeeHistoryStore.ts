import {
  employeeHistorySchemaDefaults,
  type EmployeeHistorySchema,
} from "@/features/employee/history/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: EmployeeHistorySchema;
};

type Actions = {
  updateFormData: (data: State["formData"]) => void;
};

type Store = State & Actions;

const useEmployeeHistoryStore = createStore<Store>(
  (set) => ({
    formData: employeeHistorySchemaDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "employee-history-store",
  },
);

export { useEmployeeHistoryStore };
