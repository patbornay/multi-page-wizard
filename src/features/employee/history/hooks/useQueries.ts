import { useQuery } from "@tanstack/react-query";
import {
  getEducationLevels,
  getEmploymentStatuses,
  getReasonsForLeaving,
} from "../utils/api";

const useEmploymentStatuses = () => {
  return useQuery({
    queryKey: ["employementStatuses"],
    queryFn: getEmploymentStatuses,
  });
};

const useReasonsForLeaving = () => {
  return useQuery({
    queryKey: ["reasonsForLeaving"],
    queryFn: getReasonsForLeaving,
  });
};

const useEducationLevels = () => {
  return useQuery({
    queryKey: ["educationLevels"],
    queryFn: getEducationLevels,
  });
};

export { useEmploymentStatuses, useReasonsForLeaving, useEducationLevels };
