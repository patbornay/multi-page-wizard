import type { AutocompleteOption } from "@/features/form/components/controllers/base/Autocomplete";
import { wait } from "@/utils/wait";

const getLanguages = async (): Promise<AutocompleteOption[]> => {
  await wait();
  return [
    { value: "1", label: "English" },
    { value: "2", label: "Spanish" },
    { value: "3", label: "French" },
    { value: "4", label: "German" },
    { value: "5", label: "Chinese" },
    { value: "6", label: "Japanese" },
    { value: "7", label: "Korean" },
    { value: "8", label: "Arabic" },
    { value: "9", label: "Hindi" },
    { value: "10", label: "Portuguese" },
    { value: "11", label: "Russian" },
    { value: "12", label: "Italian" },
  ];
};

const getCoreCompetencies = async (): Promise<AutocompleteOption[]> => {
  await wait();

  return [
    {
      label: "Project Management",
      value: "1",
    },
    {
      label: "Communication",
      value: "2",
    },
    {
      label: "Technical Skills",
      value: "3",
    },
    {
      label: "Leadership",
      value: "4",
    },
    {
      label: "Problem-Solving",
      value: "5",
    },
    {
      label: "Other",
      value: "6",
    },
  ];
};

export { getLanguages, getCoreCompetencies };
