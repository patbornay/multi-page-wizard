import { useQuery } from "@tanstack/react-query";

const useStates = () => {
  return useQuery({
    queryKey: ["states"],
    queryFn: getStates,
  });
};
