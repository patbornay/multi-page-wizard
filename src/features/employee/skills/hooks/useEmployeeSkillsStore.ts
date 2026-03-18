import {
  employeeSkillsDefaults,
  type EmployeeSkillsSchema,
} from "@/features/employee/skills/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: EmployeeSkillsSchema;
};

type Actions = {
  updateFormData: (data: EmployeeSkillsSchema) => void;
};

type Store = State & Actions;

const useEmployeeSkillsStore = createStore<Store>(
  (set) => ({
    formData: employeeSkillsDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "employee-skills-store",
  },
);

export { useEmployeeSkillsStore };
