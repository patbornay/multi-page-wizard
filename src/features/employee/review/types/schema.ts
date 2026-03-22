import { d } from "@/utils/dictionary";
import { z } from "zod";

const schema = z.object({
  termsAndConditionsAccepted: z.boolean().refine((val) => val === true, {
    message: `${d.youMustAcceptTermsAndConditions}.`,
  }),
});

type EmployeeReviewSchema = z.infer<typeof schema>;

const employeeReviewDefaults: EmployeeReviewSchema = {
  termsAndConditionsAccepted: false,
};

export {
  employeeReviewDefaults,
  schema as employeeReviewSchema,
  type EmployeeReviewSchema,
};
