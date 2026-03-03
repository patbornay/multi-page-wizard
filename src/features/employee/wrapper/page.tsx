import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";
import { Autocomplete } from "@/features/form/components/controllers/Autocomplete";
import { FormProvider, useForm } from "react-hook-form";
import { FormAutocomplete } from "@/features/form/components/controllers/FormAutocomplete";

interface SomeForm {
  selectedOption: string;
}

const countryOptions = [
  { label: "Australia", value: "au" },
  { label: "United Kingdom", value: "uk" },
  { label: "United States", value: "us" },
];

/**
 * Wrapper for employee components
 * @returns
 */
const Page = () => {
  const methods = useForm<SomeForm>({
    defaultValues: {
      selectedOption: "au",
    },
  });
  return (
    <>
      <SummaryDialog />
      <div>stepper</div>
      <div>divider</div>
      <FormProvider {...methods}>
        <form>
          <FormAutocomplete<SomeForm>
            name="selectedOption"
            options={countryOptions}
          />
        </form>
      </FormProvider>
      <Outlet />
    </>
  );
};

export { Page as EmployeeWrapper };
