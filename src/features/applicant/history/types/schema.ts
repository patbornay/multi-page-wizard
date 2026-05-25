import { ApiReasonForLeavingEnum } from "@/features/applicant/history/types/apiTypes";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { z } from "zod";

const ReasonForLeavingEnum = z.enum(ApiReasonForLeavingEnum);

const previousEmployerSchema = z.object({
  employerName: z.string().min(1),
  jobTitle: z.string().min(1),
  responsibilities: z.string().max(1000),
});

const educationalInstitutionsSchema = z.object({
  institutionName: z.string().min(1),
  degree: z.string().min(1),
  fieldOfStudy: z.string().min(1),
  graduationYear: z.coerce.date().max(new Date()).min(calculatePastDate(100)),
});

const schema = z
  .object({
    currentEmploymentStatus: z.string().min(1),
    reasonsForLeavingPreviousJobs: z.array(ReasonForLeavingEnum), // use to be z.array(DepreCatedEnum).min(1)
    otherReasonsForLeaving: z.string().optional(),
    highestDegreeObtained: z.string().min(1),
    previousEmployers: z.array(previousEmployerSchema).min(1),
    educationalInstitutions: z.array(educationalInstitutionsSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const hasOtherReasonsForLeavingPreviousJobs =
      data.reasonsForLeavingPreviousJobs.includes(
        ApiReasonForLeavingEnum.OTHER,
      );

    if (hasOtherReasonsForLeavingPreviousJobs && !data.otherReasonsForLeaving) {
      ctx.addIssue({
        code: "custom",
        message: "Required",
        path: ["otherReasonsForLeaving"],
      });
    }
  });

type Schema = z.infer<typeof schema>;

const defaultValues: Schema = {
  currentEmploymentStatus: "",
  educationalInstitutions: [],
  highestDegreeObtained: "",
  previousEmployers: [],
  reasonsForLeavingPreviousJobs: [],
  otherReasonsForLeaving: "",
};

export {
  defaultValues as applicantHistorySchemaDefaults,
  ReasonForLeavingEnum,
  schema as applicantHistorySchema,
  type Schema as ApplicantHistorySchema,
};
