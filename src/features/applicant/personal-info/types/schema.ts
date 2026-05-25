import { calculatePastDate } from "@/utils/calculatePastDate";
import validator from "validator";
import { z } from "zod";

const schema = z.object({
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
  email: z.email(),
  phoneNumber: z
    .string()
    .min(1)
    .refine((val) => validator.isMobilePhone(val, "en-AU")),
  dateOfBirth: z.coerce
    .date()
    .max(calculatePastDate(18))
    .min(calculatePastDate(100)),
  state: z.string().min(1),
  city: z.string().min(1),
  streetAddress: z.string().min(1),
});

type Schema = z.infer<typeof schema>;

const defaultValues: Schema = {
  city: "",
  dateOfBirth: calculatePastDate(18),
  email: "",
  firstName: "",
  lastName: "",
  phoneNumber: "",
  state: "",
  streetAddress: "",
};

export {
  schema as applicantPersonalInfoSchema,
  type Schema as ApplicantPersonalInfoSchema,
  defaultValues as applicantPersonalInfoDefaults,
};
