import { useWatch, type SubmitHandler } from "react-hook-form";
import { useCities, useStates } from "./hooks/useQueries";
import {
  employeePersonalInfoDefaults,
  employeePersonalInfoSchema,
  type EmployeePersonalInfoSchema as EPISchema,
} from "./types/schema";
import { type AutocompleteOption } from "@/features/form/components/controllers/base/Autocomplete";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { d } from "@/utils/dictionary";
import { Grid } from "@mui/material";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { useEmployeePersonalInfoStore } from "./hooks/useEmployeePersonInfoStore";
import { useNavigate } from "react-router";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import { FormDatePicker } from "@/features/form/components/controllers/rhf/FormDatePicker";

const EmployeePersonalInfoPage = () => {
  const statesQuery = useStates();
  const citiesQuery = useCities();

  const { control, setValue } = useFormContext<EPISchema>();
  const state = useWatch({ control, name: "state" });

  // could be generalised
  const handleOptionSelect = (option: AutocompleteOption | null) => {
    if (!option) {
      setValue("city", "");
    }
  };

  return (
    <>
      <Grid size={{ xs: 4 }}>
        <FormTextField<EPISchema> name={"firstName"} label={d.firstName} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<EPISchema> name={"lastName"} label={d.lastName} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormDatePicker<EPISchema>
          name="dateOfBirth"
          label={d.dateOfBirth}
          maxDate={calculatePastDate(18)}
          minDate={calculatePastDate(100)}
        />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<EPISchema> name={"email"} label={d.email} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<EPISchema> name={"phoneNumber"} label={d.phoneNumber} />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<EPISchema>
          name="state"
          options={statesQuery.data}
          loading={statesQuery.isLoading}
          textFieldProps={{ label: d.state }}
          onOptionSelect={handleOptionSelect}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        {!!state && (
          <FormAutocomplete<EPISchema>
            name="city"
            options={citiesQuery.data}
            loading={citiesQuery.isLoading}
            textFieldProps={{ label: d.city }}
          />
        )}
      </Grid>
      <Grid size={{ xs: 12 }}>
        {/* replace this with a more sophisticated street address seach autocomplete */}
        <FormTextField<EPISchema>
          name="streetAddress"
          label={d.streetAddress}
          multiline
          maxRows={4}
        />
      </Grid>
    </>
  );
};

type EPIProviderProps = { readOnly?: boolean };
const EPIProvider = ({ readOnly }: EPIProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useEmployeePersonalInfoStore();

  const handleSubmit: SubmitHandler<EPISchema> = (data) => {
    updateFormData(data);
    navigate("/employee/history");
  };

  return (
    <Form
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      schema={employeePersonalInfoSchema}
      values={formData}
      defaultValues={employeePersonalInfoDefaults}
      onSubmit={handleSubmit}
      readOnly={readOnly}
      title={d.personalInfo}
    >
      <EmployeePersonalInfoPage />
    </Form>
  );
};

export { EPIProvider as EmployeePersonalInfo };
