import { useFormContext } from "@/features/form/hooks/useFormContext";
import { type ApplicantSkillsSchema } from "../types/schema";
import { useFieldArray } from "react-hook-form";
import { Grid, IconButton, Typography } from "@mui/material";
import { d } from "@/utils/dictionary";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import { ErrorMessage } from "@/features/form/components/controllers/rhf/FormErrorMessage";
import { SkillSet } from "./SkillSet";

const SkillSets = () => {
  const { control, readOnly } = useFormContext<ApplicantSkillsSchema>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "skillSets",
  });
  const handleAddClick = () => {
    append({
      category: "",
      subcategory: "",
      skills: [],
      description: "",
      yearsOfExperience: 2,
    });
  };

  return (
    <>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={12}
        id="skillSets"
      >
        <Typography variant="subtitle2">{d.skillSets}: </Typography>
        {!readOnly && (
          <IconButton onClick={handleAddClick} color="success">
            <AddCircleRoundedIcon />
          </IconButton>
        )}
      </Grid>
      {fields.map((field, index) => (
        <SkillSet fieldIndex={index} fieldRemove={remove} key={field.id} />
      ))}
      <Grid sx={{ display: "flex" }} size={{ sm: 12, md: 12, lg: 12 }}>
        <ErrorMessage<ApplicantSkillsSchema> name="skillSets" />
      </Grid>
    </>
  );
};

export { SkillSets };
