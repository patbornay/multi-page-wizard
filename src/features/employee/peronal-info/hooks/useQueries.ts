import { useQuery } from "@tanstack/react-query";
import { getCities, getStates } from "../utils/api";

const useStates = () => {
  return useQuery({
    queryKey: ["states"],
    queryFn: getStates,
  });
};

const useCities = () => {
  return useQuery({
    queryKey: ["states"],
    queryFn: getStates,
  });
};

export { useStates, useCities };
