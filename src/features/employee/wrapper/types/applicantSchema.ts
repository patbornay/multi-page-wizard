import type z from "zod";
import { employeeAdditionalInfoSchema } from "../../additional-info/types/schema";
import { employeeHistorySchema } from "../../history/types/schema";
import { employeePersonalInfoSchema } from "../../personal-info/types/schema";
import { employeeReviewSchema } from "../../review/types/schema";
import { employeeSkillsSchema } from "../../skills/types/schema";

const applicantSchema = employeePersonalInfoSchema
  .and(employeeSkillsSchema)
  .and(employeeHistorySchema)
  .and(employeeReviewSchema)
  .and(employeeAdditionalInfoSchema);

type EmployeeSchema = z.infer<typeof applicantSchema>;

export { applicantSchema, type EmployeeSchema };
