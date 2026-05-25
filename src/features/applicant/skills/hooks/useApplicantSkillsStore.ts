import {
  applicantSkillsDefaults,
  type ApplicantSkillsSchema,
} from "@/features/applicant/skills/types/schema";
import { createStore } from "@/utils/createStore";

type State = {
  formData: ApplicantSkillsSchema;
};

type Actions = {
  updateFormData: (data: ApplicantSkillsSchema) => void;
};

type Store = State & Actions;

const useApplicantSkillsStore = createStore<Store>(
  (set) => ({
    formData: applicantSkillsDefaults,
    updateFormData: (data) =>
      set((state) => {
        state.formData = data;
      }),
  }),
  {
    name: "applicant-skills-store",
  },
);

export { useApplicantSkillsStore };
