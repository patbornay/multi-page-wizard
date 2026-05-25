import { useNavigate } from "react-router";
import { useApplicantSkillsStore as useApplicantSkillsStore } from "./hooks/useApplicantSkillsStore";
import { useWatch, type SubmitHandler } from "react-hook-form";
import {
  applicantSkillsDefaults,
  applicantSkillsSchema,
  type ApplicantSkillsSchema,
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

const ApplicantSkillsPage = () => {
  const coreCompetenciesQuery = useCoreCompetencies();
  const languagesQuery = useLanguages();

  const { control } = useFormContext<ApplicantSkillsSchema>();

  const coreCompetencies = useWatch({
    control,
    name: "coreCompetencies",
  });
  return (
    <>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="coreCompetencies"
          options={coreCompetenciesQuery.data}
          textFieldProps={{ label: d.coreCompetencies }}
          multiple
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        {coreCompetencies.includes(ApiCoreCompetencyEnum.OTHER) && (
          <FormTextField<ApplicantSkillsSchema>
            name="otherCoreCompetencies"
            label={d.otherCoreCompetencies}
            multiline
            maxRows={4}
          />
        )}
      </Grid>
      <Grid size={{ xs: 12 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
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

type ApplicantSkillsProviderProps = {
  readOnly?: boolean;
};
const ApplicantSkillsProvider = ({
  readOnly,
}: ApplicantSkillsProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useApplicantSkillsStore();

  const handleSubmit: SubmitHandler<ApplicantSkillsSchema> = (data) => {
    updateFormData(data);
    navigate("/applicant/additional-info");
  };
  return (
    <Form
      title={d.skills}
      schema={applicantSkillsSchema}
      defaultValues={applicantSkillsDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <ApplicantSkillsPage />
    </Form>
  );
};

export { ApplicantSkillsProvider as ApplicantSkills };
