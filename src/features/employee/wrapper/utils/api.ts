import { wait } from "@/utils/wait";
import type { EmployeeSchema } from "../types/employeeSchema";

const createEmployee = async (data: EmployeeSchema) => {
  await wait();
  console.log("creating...", data);
};

export { createEmployee };
