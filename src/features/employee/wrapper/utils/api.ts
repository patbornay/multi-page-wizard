import { wait } from "@/utils/wait";
import type { EmployeeSchema } from "../types/applicantSchema";

const createApplicant = async (data: EmployeeSchema) => {
  await wait();
  console.log("creating...", data);
};

export { createApplicant };
