import { useWatch, type SubmitHandler } from "react-hook-form";
import { useCities, useStates } from "./hooks/useQueries";
import {
  employeePersonalInfoDefaults,
  employeePersonalInfoSchema,
  type EmployeePersonalInfoSchema,
  type EmployeePersonalInfoSchema as Schema,
} from "./types/schema";
import type { AutocompleteOption } from "@/features/form/components/controllers/Autocomplete";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { d } from "@/utils/dictionary";
import { Grid } from "@mui/material";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Form } from "@/features/form/components/controllers/Form";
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
      <Grid>
        {/* <TextField<Schema> name={"firstName"} label={d.firstName} /> */}
      </Grid>
    </>
  );
};

const Provider = () => {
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
    >
      <EmployeePersonalInfoPage />
    </Form>
  );
};

export { Provider as EmployeePersonalInfo };
