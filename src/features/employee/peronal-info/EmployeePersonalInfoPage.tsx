import { useWatch, type SubmitHandler } from "react-hook-form";
import { useCities, useStates } from "./hooks/useQueries";
import {
  employeePersonalInfoDefaults,
  employeePersonalInfoSchema,
  type EmployeePersonalInfoSchema as EPISchema,
} from "./types/schema";
import type { AutocompleteOption } from "@/features/form/components/controllers/base/Autocomplete";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { d } from "@/utils/dictionary";
import { Grid } from "@mui/material";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { useEmployeePersonalInfoStore } from "./hooks/useEmployeePersonInfoStore";
import { useNavigate } from "react-router";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";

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
        <FormTextField<EPISchema>
          name={"firstName"}
          label={d.firstName}
          autoComplete="off"
        />
      </Grid>
      <Grid></Grid>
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
