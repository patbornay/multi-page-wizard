import { Grid, Typography } from "@mui/material";
import { useProficiencyLevels } from "../hooks/useQueries";
import { d } from "@/utils/dictionary";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import type { ApplicantSkillsSchema } from "../types/schema";

const ProficiencyLevels = () => {
  const proficiencyLevelsQuery = useProficiencyLevels();

  return (
    <>
      <Grid sx={{ display: "flex", alignItems: "center" }} size={{ xs: 12 }}>
        <Typography>{d.proficiencyLevels}</Typography>
      </Grid>
      <Grid size={{ xs: 2.4 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="proficiencyLevels.projectManagement"
          options={proficiencyLevelsQuery.data}
          textFieldProps={{ label: d.projectManagement }}
          loading={proficiencyLevelsQuery.isLoading}
        />
      </Grid>
      <Grid size={{ xs: 2.4 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="proficiencyLevels.communication"
          options={proficiencyLevelsQuery.data}
          textFieldProps={{ label: d.communication }}
          loading={proficiencyLevelsQuery.isLoading}
        />
      </Grid>
      <Grid size={{ xs: 2.4 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="proficiencyLevels.technicalSkills"
          options={proficiencyLevelsQuery.data}
          textFieldProps={{ label: d.technicalSkills }}
          loading={proficiencyLevelsQuery.isLoading}
        />
      </Grid>
      <Grid size={{ xs: 2.4 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="proficiencyLevels.leadership"
          options={proficiencyLevelsQuery.data}
          textFieldProps={{ label: d.leadership }}
          loading={proficiencyLevelsQuery.isLoading}
        />
      </Grid>
      <Grid size={{ xs: 2.4 }}>
        <FormAutocomplete<ApplicantSkillsSchema>
          name="proficiencyLevels.problemSolving"
          options={proficiencyLevelsQuery.data}
          textFieldProps={{ label: d.problemSolving }}
          loading={proficiencyLevelsQuery.isLoading}
        />
      </Grid>
    </>
  );
};

export { ProficiencyLevels };
