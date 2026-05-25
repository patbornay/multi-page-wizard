import { useQuery } from "@tanstack/react-query";
import {
  getCoreCompetencies,
  getLanguages,
  getProficiencyLevels,
  getSkillCategories,
  getSkills,
  getSkillSubcategories,
} from "../utils/api";

const useCoreCompetencies = () => {
  return useQuery({
    queryKey: ["coreCompetencies"],
    queryFn: getCoreCompetencies,
  });
};

const useLanguages = () => {
  return useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
  });
};

const useProficiencyLevels = () => {
  return useQuery({
    queryKey: ["proficiencyLevels"],
    queryFn: getProficiencyLevels,
  });
};

const useSkillCategories = () => {
  return useQuery({
    queryKey: ["skillCategories"],
    queryFn: getSkillCategories,
  });
};

const useSkillsSubcategories = (category: string) => {
  return useQuery({
    queryKey: ["skillSubcategory", { category }],
    queryFn: () => getSkillSubcategories(category),
    enabled: !!category,
  });
};

const useSkills = (subcategory: string) => {
  return useQuery({
    queryKey: ["skills", { subcategory }],
    queryFn: () => getSkills(subcategory),
    enabled: !!subcategory,
  });
};

export {
  useCoreCompetencies,
  useLanguages,
  useProficiencyLevels,
  useSkillCategories,
  useSkillsSubcategories,
  useSkills,
};
