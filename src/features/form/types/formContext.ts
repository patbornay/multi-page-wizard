import { type UseFormReturn } from "react-hook-form";

/**
 * A type alias that is a generic, accepting a type T that must be a Record object with string keys
 * This generic will have all the properties from UseFormReturn and a readOnly flag
 *
 * Example
 * type Employee = { name: string; age number; }
 * const myForm: FormContext<Employee> = { readOnly: true, };
 *
 * // myForm will have the UserFormReturn<Employee> methods and readOnly
 * myForm.readOnly
 * myForm.register("thing");
 */
type FormContext<T extends Record<string, unknown>> = UseFormReturn<T> & {
  readOnly: boolean;
};

export { type FormContext };
