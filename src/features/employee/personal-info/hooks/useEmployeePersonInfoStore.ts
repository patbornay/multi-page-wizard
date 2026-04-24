import {
  employeePersonalInfoDefaults,
  type EmployeePersonalInfoSchema as Schema,
} from "@/features/employee/personal-info/types/schema";
import { createStore } from "@/utils/createStore";

// Type representing the form data in an object for easy updating
// as opposed to just using Schema in the store's update logic which would
// require a lot of spreading and individually replacing each field.
type State = {
  formData: Schema;
};

// Type reflecting the expected functions to update form data fields
type Actions = {
  updateFormData: (data: Schema) => void;
  updateFieldData: <K extends keyof Schema>(field: K, data: Schema[K]) => void;
};

// Type combo for readability
type Store = State & Actions;

/**
 * Store for managing employee personal info, contains the data and functions to
 * udpate all fields at once or update a specific field. It is typed so that all update
 * attemps must match an existing field on the personal info schema.
 */
const useEmployeePersonalInfoStore = createStore<Store>(
  (set) => ({
    formData: employeePersonalInfoDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
    updateFieldData: (field, data) =>
      set((state) => {
        state.formData[field] = data;
      }),
  }),
  {
    name: "employee-personal-info-store",
  },
);

export { useEmployeePersonalInfoStore };
