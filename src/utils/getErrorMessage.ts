import { ZodError } from "zod";
import { humaniseFieldName } from "./humaniseFieldName";

const getErrorMessage = (error: unknown): string => {
  let message: string;

  if (error instanceof ZodError) {
    message = error.issues
      .map(
        (item) =>
          `${humaniseFieldName(item.path[0] as string | number)}: ${item.message}`,
      )
      .join(", ");
  } else if (error instanceof Error) {
    message = error.message;
  } else if (error && typeof error === "object" && "message" in error) {
    message = String(error.message);
  } else if (typeof error === "string") {
    message = error;
  } else {
    message = "Unknonw error";
  }

  return message;
};

export { getErrorMessage };
