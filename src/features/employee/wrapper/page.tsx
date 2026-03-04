import { Outlet } from "react-router";
import { SummaryDialog } from "./components/SummaryDialog";
import { Autocomplete } from "@/features/form/components/controllers/Autocomplete";
import { FormProvider, useForm, useWatch, type Control } from "react-hook-form";
import { FormAutocomplete } from "@/features/form/components/controllers/FormAutocomplete";
import { useState } from "react";
import type {
  AutocompleteOption,
  AutocompleteProps,
} from "@/features/form/components/controllers/Autoinput";

interface SomeForm {
  selectedOption: string;
  multiSelectedOption: string[];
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
      multiSelectedOption: [],
    },
  });
  const [testValue, setTestValue] = useState<AutocompleteOption | null>();
  const [multiTest, setMultiTestValue] = useState<AutocompleteOption[]>([]);
  return (
    <>
      <SummaryDialog />
      <div>stepper</div>
      <div>divider</div>
      RHF inputs
      <FormProvider {...methods}>
        <form>
          <FormAutocomplete<SomeForm>
            multiple={false}
            name="selectedOption"
            options={countryOptions}
          />

          <FormAutocomplete<SomeForm>
            multiple={true}
            name="multiSelectedOption"
            options={countryOptions}
          />
        </form>
      </FormProvider>
      <br></br>
      Non-RHF inputs
      <Autocomplete
        multiple={false}
        value={testValue}
        onChange={(newValue) => {
          setTestValue(
            countryOptions.find((option) => option.value === newValue) ?? null,
          );
        }}
        options={countryOptions}
        textFieldProps={{ label: "Fruit", placeholder: "Search fruits..." }}
      />
      testValue: {JSON.stringify(testValue)}
      <Autocomplete
        multiple
        options={countryOptions}
        value={multiTest}
        onChange={(values) => console.log(values)}
        onOptionSelect={(options) => setMultiTestValue(options)}
      />
      multiTestValue: {JSON.stringify(multiTest)}
      <br></br>
      <Outlet />
    </>
  );
};

export { Page as EmployeeWrapper };
