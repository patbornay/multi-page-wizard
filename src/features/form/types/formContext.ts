import { type UseFormReturn } from "react-hook-form";

/**
 * Generic type T that must extend a Record object with string keys
 * This generic will have all the properties from UseFormReturn and a readOnly flag
 *
 * Example
 * type Applicant = { name: string; age number; }
 * const myForm: FormContext<Applicant> = { readOnly: true, };
 *
 * // myForm will have the UserFormReturn<Applicant> methods and readOnly
 * myForm.readOnly
 * myForm.register("thing");
 */
type FormContext<T extends Record<string, unknown>> = UseFormReturn<T> & {
  readOnly: boolean;
};

export { type FormContext };
