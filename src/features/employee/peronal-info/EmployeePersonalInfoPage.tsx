import { useWatch, type SubmitHandler } from "react-hook-form";
import { useCities, useStates } from "./hooks/useQueries";
import {
  employeePersonalInfoDefaults,
  employeePersonalInfoSchema,
  type EmployeePersonalInfoSchema,
  type EmployeePersonalInfoSchema as Schema,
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

const EmployeePersonalInfoPage = () => {
  const statesQuery = useStates();
  const citiesQuery = useCities();

  const { control, setValue } = useFormContext<Schema>();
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
        {/* <TextField<Schema> name={"firstName"} label={d.firstName} /> */}
      </Grid>
      <Grid></Grid>
    </>
  );
};

type ProviderProps = { readOnly?: boolean };
const Provider = ({ readOnly }: ProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useEmployeePersonalInfoStore();

  const handleSubmit: SubmitHandler<EmployeePersonalInfoSchema> = (data) => {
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

export { Provider as EmployeePersonalInfo };
