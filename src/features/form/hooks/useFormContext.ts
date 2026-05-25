import { useFormContext as useRHFFormContext } from "react-hook-form";
import type { FormContext } from "../types/formContext";
import { useFormReadOnly } from "../components/FormReadOnlyContext";

/**
 * Custome wrapper around react-hook-form's useFormContext hook.
 *
 * Provides type-safe access to form context with an additional 'readOnly' flage.
 * The form provider must supply a FormContext object that includes the readOnly prop
 *
 * @template T - the shape of the form data (must be an object with string keys)
 * @returns the form context object with all the rhf methods plus readOnly flag
 * @throws {Error} if used outside of a FormProvider
 *
 * @example
 * const { register, readOnly } - useFormContext<ApplicantForm>();
 */
const useFormContext = <
  T extends Record<string, unknown>,
>(): FormContext<T> => {
  const context = useRHFFormContext<T>();
  const readOnly = useFormReadOnly();

  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }

  return { ...context, readOnly };
};

export { useFormContext };
