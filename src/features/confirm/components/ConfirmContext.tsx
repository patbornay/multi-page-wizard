import { createContext } from "react";
import type { ConfirmOptions } from "../types/confirmOptions";

type ConfirmContextState = (
  confirmOptionsArgs: ConfirmOptions,
) => Promise<unknown>;

export const ConfirmContext = createContext<ConfirmContextState | undefined>(
  undefined,
);
