import { useQuery } from "@tanstack/react-query";
import { getCities, getStates } from "../utils/api";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { useWatch } from "react-hook-form";
import type { ApplicantPersonalInfoSchema } from "../types/schema";

const useStates = () => {
  return useQuery({
    queryKey: ["states"],
    queryFn: getStates,
  });
};

const useCities = () => {
  const { control } = useFormContext<ApplicantPersonalInfoSchema>();
  const state = useWatch({ control, name: "state" });

  return useQuery({
    queryKey: ["cities", { state }],
    queryFn: () => getCities(state),
  });
};

export { useStates, useCities };
