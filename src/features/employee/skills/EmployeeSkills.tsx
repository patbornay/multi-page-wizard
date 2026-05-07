import { useNavigate } from "react-router";
import { useEmployeeSkillsStore } from "./hooks/useEmployeeSkillsStore";
import { useWatch, type SubmitHandler } from "react-hook-form";
import {
  employeeSkillsDefaults,
  employeeSkillsSchema,
  type EmployeeSkillsSchema,
} from "./types/schema";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { d } from "@/utils/dictionary";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { useCoreCompetencies, useLanguages } from "./hooks/useQueries";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Grid } from "@mui/material";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import { ApiCoreCompetencyEnum } from "./types/apiTypes";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { ProficiencyLevels } from "./components/ProficiencyLevels";
import { SkillSets } from "./components/SkillSets";

const EmployeeSkillsPage = () => {
  const coreCompetenciesQuery = useCoreCompetencies();
  const languagesQuery = useLanguages();

  const { control } = useFormContext<EmployeeSkillsSchema>();

  const coreCompetencies = useWatch({
    control,
    name: "coreCompetencies",
  });
  return (
    <>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<EmployeeSkillsSchema>
          name="coreCompetencies"
          options={coreCompetenciesQuery.data}
          textFieldProps={{ label: d.coreCompetencies }}
          multiple
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        {coreCompetencies.includes(ApiCoreCompetencyEnum.OTHER) && (
          <FormTextField<EmployeeSkillsSchema>
            name="otherCoreCompetencies"
            label={d.otherCoreCompetencies}
            multiline
            maxRows={4}
          />
        )}
      </Grid>
      <Grid size={{ xs: 12 }}>
        <FormAutocomplete<EmployeeSkillsSchema>
          name="languagesSpoken"
          options={languagesQuery.data}
          textFieldProps={{ label: d.languagesSpoken }}
          multiple
        />
      </Grid>

      <ProficiencyLevels />
      <SkillSets />
    </>
  );
};

type EmployeeSkillsProviderProps = {
  readOnly?: boolean;
};
const EmployeeSkillsProvider = ({ readOnly }: EmployeeSkillsProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useEmployeeSkillsStore();

  const handleSubmit: SubmitHandler<EmployeeSkillsSchema> = (data) => {
    updateFormData(data);
    navigate("/employee/additional-info");
  };
  return (
    <Form
      title={d.skills}
      schema={employeeSkillsSchema}
      defaultValues={employeeSkillsDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <EmployeeSkillsPage />
    </Form>
  );
};

export { EmployeeSkillsProvider as EmployeeSkills };
