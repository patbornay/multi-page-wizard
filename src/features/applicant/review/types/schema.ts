import { d } from "@/utils/dictionary";
import { z } from "zod";

const schema = z.object({
  termsAndConditionsAccepted: z.boolean().refine((val) => val === true, {
    message: `${d.youMustAcceptTermsAndConditions}.`,
  }),
});

type ApplicantReviewSchema = z.infer<typeof schema>;

const applicantReviewDefaults: ApplicantReviewSchema = {
  termsAndConditionsAccepted: false,
};

export {
  applicantReviewDefaults,
  schema as applicantReviewSchema,
  type ApplicantReviewSchema,
};
