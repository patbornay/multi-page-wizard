import { useQuery } from "@tanstack/react-query";
import { getTermsAndConditions } from "../util/api";

const useTermsAndConditions = () => {
  return useQuery({
    queryKey: ["termsAndConditions"],
    queryFn: getTermsAndConditions,
  });
};

export { useTermsAndConditions };
