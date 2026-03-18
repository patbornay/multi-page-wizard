/**
 * Returns the current date minus the given number of years
 * @param years number of years to subtract of the current date
 * @returns a Date
 */
const calculatePastDate = (years: number): Date => {
  const today = new Date();
  return new Date(
    today.getFullYear() - years,
    today.getMonth(),
    today.getDate(),
  );
};

export { calculatePastDate };
