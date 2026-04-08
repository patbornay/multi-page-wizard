import type { FieldErrors } from "react-hook-form";
import { d } from "./dictionary";
import { humaniseFieldName } from "./humaniseFieldName";

export type ErrorMessage = {
  field: string; // full dot/bracket notation path e.g. "items[0].name"
  label: string; // human-readable field label e.g. "Name"
  message: string | undefined;
  category?: string; // human-readable label of the parent array e.g. "Items"
  index?: number; // index of the item in the parent array e.g. 0
};

type ErrorValue = {
  message?: string;
  type?: string;
  ref?: unknown;
} & Record<string, unknown>;

/**
 * Recursively traverses a react-hook-form errors object and flattens it
 * into an array of ErrorMessage objects, each representing a single field error.
 *
 * Handles three cases at each node:
 * - Array fields: iterates over each item and recurses with an indexed path e.g. "items[0]"
 * - Object fields with a message: leaf node, pushes the error and stops
 * - Object fields without a message: intermediate node, recurses deeper
 *
 * @example
 * // Given errors:
 * // { items: [{ name: { message: "required" } }] }
 * formatErrors(errors)
 * // → [{ field: "items[0].name", label: "Name", message: "required", category: "Items", index: 0 }]
 */
export const formatErrors = <T extends Record<string, unknown>>(
  errors: FieldErrors<T>,
): ErrorMessage[] => {
  const formattedErrors: ErrorMessage[] = [];

  /**
   * Recursively processes an error object node, building up the field path
   * and label as it traverses deeper into the error tree.
   *
   * @param obj - the current error node being processed
   * @param parentField - the accumulated field path up to this node e.g. "items[0]"
   * @param parentLabel - the human-readable label of the parent array field
   */
  const processErrors = (
    obj: FieldErrors<T> | ErrorValue | Array<ErrorValue>,
    parentField = "",
    parentLabel = "",
  ) => {
    // base case — stop if we've reached a primitive or null
    if (!obj || typeof obj !== "object") {
      return;
    }

    // check the props of the obj
    Object.entries(obj).forEach(([key, value]) => {
      if (!key || value === undefined) {
        return;
      }

      // build the full dot/bracket path to this field e.g. "items[0].subitems[0].name"
      // this will ensure preceeding parent calls to processErrors are continously added to
      const currentField = parentField ? `${parentField}.${key}` : key;

      // extract array index if this field is inside an array e.g. "items[2].name" -> 2
      const isArrayField = currentField.includes("[");
      /**
       * regex breakdown
       * - '\[' match a literal bracket
       * - ( tell regex we want to capture a 'group' so the result will be an array of matches
       * - \d+ match one or more digits
       * - ) end capturing a group
       * - '\]' match a literal bracket
       *
       * example
       * const arrayMatch = "items[2].name".match(/\[(\d+)\]/)
       *
       * result
       * [
       *  "[2]", <-- [0] the full match , the entire substring, which we aren't using
       *  "2", <-- [1] the capture group, just the digit inside the brackets, which is what arrayIndex is getting
       * ]
       */
      const arrayMatch = currentField.match(/\[(\d+)\]/);
      const arrayIndex = arrayMatch ? parseInt(arrayMatch[1]) : undefined;

      // the top-level array name is used as the category e.g. "items[0].name" → "items"
      const categoryName = currentField.split("[")[0];
      const categoryLabel =
        d[categoryName as keyof typeof d] || humaniseFieldName(categoryName);

      if (Array.isArray(value)) {
        // recursion case 1 — array field, recurse into each item with an indexed path
        value.forEach((item, index) => {
          if (item) {
            processErrors(item, `${currentField}[${index}]`, categoryLabel);
          }
        });
      } else if (value && typeof value === "object") {
        const errorValue = value as ErrorValue;
        if (errorValue.message) {
          formattedErrors.push({
            field: currentField,
            label: d[key as keyof typeof d] || humaniseFieldName(key),
            message: errorValue.message,
            category: isArrayField ? categoryLabel : undefined,
            index: arrayIndex,
          });
        } else {
          // recursion case 2 - intermediate node with no message, traverse deeper
          processErrors(errorValue, currentField, parentLabel);
        }
      }
    });
  };

  try {
    processErrors(errors);
  } catch (error) {
    console.error("Error processing form errors:", error);
  }

  return formattedErrors.sort((a, b) => {
    if (a.category && b.category) {
      if (a.category !== b.category) {
        return a.category.localeCompare(b.category);
      }
      return (a.index || 0) - (b.index || 0);
    }
    if (a.category) return 1;
    if (b.category) return -1;
    return 0;
  });
};
