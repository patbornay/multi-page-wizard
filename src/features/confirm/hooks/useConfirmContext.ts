import { ConfirmContext } from "@/features/confirm/components/ConfirmContext";
import { useContext as useReactContext } from "react";

const useConfirmContext = () => {
  const confirmContext = useReactContext(ConfirmContext);

  if (confirmContext === undefined) {
    throw new Error(
      "useConfirmContext must be used with a context(ConfirmContext)",
    );
  }

  return confirmContext;
};

export { useConfirmContext };
