import { useQuery } from "@tanstack/react-query";
import { getCoreCompetencies, getLanguages } from "../utils/api";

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

export { useCoreCompetencies, useLanguages };
