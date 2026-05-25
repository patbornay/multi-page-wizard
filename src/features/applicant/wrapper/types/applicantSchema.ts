import type z from "zod";
import { applicantAdditionalInfoSchema } from "../../additional-info/types/schema";
import { applicantHistorySchema } from "../../history/types/schema";
import { applicantPersonalInfoSchema } from "../../personal-info/types/schema";
import { applicantReviewSchema } from "../../review/types/schema";
import { applicantSkillsSchema } from "../../skills/types/schema";

const applicantSchema = applicantPersonalInfoSchema
  .and(applicantSkillsSchema)
  .and(applicantHistorySchema)
  .and(applicantReviewSchema)
  .and(applicantAdditionalInfoSchema);

type ApplicantSchema = z.infer<typeof applicantSchema>;

export { applicantSchema, type ApplicantSchema };
