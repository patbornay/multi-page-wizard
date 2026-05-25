import { useWatch, type SubmitHandler } from "react-hook-form";
import { useCities, useStates } from "./hooks/useQueries";
import {
  applicantPersonalInfoDefaults,
  applicantPersonalInfoSchema,
  type ApplicantPersonalInfoSchema as APISchema,
} from "./types/schema";
import { type AutocompleteOption } from "@/features/form/components/controllers/base/Autocomplete";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { d } from "@/utils/dictionary";
import { Grid } from "@mui/material";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { useApplicantPersonalInfoStore as useApplicantPersonalInfoStore } from "./hooks/useApplicantPersonInfoStore";
import { useNavigate } from "react-router";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import { FormDatePicker } from "@/features/form/components/controllers/rhf/FormDatePicker";

const ApplicantPersonalInfoPage = () => {
  const statesQuery = useStates();
  const citiesQuery = useCities();

  const { control, setValue } = useFormContext<APISchema>();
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
        <FormTextField<APISchema> name={"firstName"} label={d.firstName} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<APISchema> name={"lastName"} label={d.lastName} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormDatePicker<APISchema>
          name="dateOfBirth"
          label={d.dateOfBirth}
          maxDate={calculatePastDate(18)}
          minDate={calculatePastDate(100)}
        />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<APISchema> name={"email"} label={d.email} />
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<APISchema> name={"phoneNumber"} label={d.phoneNumber} />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<APISchema>
          name="state"
          options={statesQuery.data}
          loading={statesQuery.isLoading}
          textFieldProps={{ label: d.state }}
          onOptionSelect={handleOptionSelect}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        {!!state && (
          <FormAutocomplete<APISchema>
            name="city"
            options={citiesQuery.data}
            loading={citiesQuery.isLoading}
            textFieldProps={{ label: d.city }}
          />
        )}
      </Grid>
      <Grid size={{ xs: 12 }}>
        {/* replace this with a more sophisticated street address seach autocomplete */}
        <FormTextField<APISchema>
          name="streetAddress"
          label={d.streetAddress}
          multiline
          maxRows={4}
        />
      </Grid>
    </>
  );
};

type APIProviderProps = { readOnly?: boolean };
const APIProvider = ({ readOnly }: APIProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useApplicantPersonalInfoStore();

  const handleSubmit: SubmitHandler<APISchema> = (data) => {
    updateFormData(data);
    navigate("/applicant/history");
  };

  return (
    <Form
      title={d.personalInfo}
      schema={applicantPersonalInfoSchema}
      defaultValues={applicantPersonalInfoDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <ApplicantPersonalInfoPage />
    </Form>
  );
};

export { APIProvider as ApplicantPersonalInfo };
