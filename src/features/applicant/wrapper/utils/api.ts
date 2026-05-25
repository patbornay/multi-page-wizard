import { wait } from "@/utils/wait";
import type { ApplicantSchema as ApplicantSchema } from "../types/applicantSchema";

const createApplicant = async (data: ApplicantSchema) => {
  await wait();
  console.log("creating...", data);
};

export { createApplicant };
