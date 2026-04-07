/**
 * Converts a camelCase string into a human-readable label by splitting
 * on capital letters, joining with spaces, and capitalising the first character.
 * @example
 * humanizeFieldName("lineItems") // → "Line Items"
 * humanizeFieldName("firstName") // → "First Name"
 * @param field
 * @returns
 */
const humaniseFieldName = (field: string | number): string => {
  const str = field.toString();

  return str
    .split(/(?=[A-Z])/)
    .join(" ")
    .replace(/^./, (item) => item.toUpperCase());
};

export { humaniseFieldName };
