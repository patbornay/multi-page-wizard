import { useFormContext } from "@/features/form/hooks/useFormContext";
import { useWatch, type UseFieldArrayRemove } from "react-hook-form";
import { type ApplicantSkillsSchema } from "../types/schema";
import { Chip, Grid, IconButton } from "@mui/material";
import { d } from "@/utils/dictionary";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import {
  useSkillCategories,
  useSkills,
  useSkillsSubcategories,
} from "../hooks/useQueries";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";

type SkillSetProps = {
  fieldIndex: number;
  fieldRemove: UseFieldArrayRemove;
};
const SkillSet = ({ fieldIndex, fieldRemove }: SkillSetProps) => {
  const { control, setValue, readOnly } =
    useFormContext<ApplicantSkillsSchema>();

  const category = useWatch({
    control,
    name: `skillSets.${fieldIndex}.category`,
  });

  const subCategory = useWatch({
    control,
    name: `skillSets.${fieldIndex}.subcategory`,
  });

  const skillCategoriesQuery = useSkillCategories();
  const skillSubcategoriesQuery = useSkillsSubcategories(category);
  const skillsQuery = useSkills(subCategory);

  const handleRemoveClick = () => {
    fieldRemove(fieldIndex);
  };

  const handleCategoryChange = () => {
    setValue(`skillSets.${fieldIndex}.subcategory`, "");
    setValue(`skillSets.${fieldIndex}.skills`, []);
  };

  const handleSubcategoryChange = () => {
    setValue(`skillSets.${fieldIndex}.skills`, []);
  };

  return (
    <>
      <Grid sx={{ display: "flex", alignItems: "center" }} size={{ xs: 12 }}>
        <Chip
          label={`${d.skill} #${fieldIndex + 1}:`}
          size="small"
          color="secondary"
        />
        {!readOnly && (
          <IconButton color="error" onClick={handleRemoveClick}>
            <RemoveCircleOutlineRoundedIcon />
          </IconButton>
        )}
      </Grid>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={{ xs: 12 }}
        spacing={2}
        container
      >
        <Grid size={{ xs: 4 }}>
          <FormAutocomplete<ApplicantSkillsSchema>
            name={`skillSets.${fieldIndex}.category`}
            options={skillCategoriesQuery.data}
            textFieldProps={{ label: d.category }}
            onOptionSelect={handleCategoryChange}
          />
        </Grid>
        {!!category && (
          <Grid size={{ xs: 4 }}>
            <FormAutocomplete<ApplicantSkillsSchema>
              name={`skillSets.${fieldIndex}.subcategory`}
              options={skillSubcategoriesQuery.data}
              textFieldProps={{ label: d.subCategory }}
              onOptionSelect={handleSubcategoryChange}
            />
          </Grid>
        )}
        {!!subCategory && (
          <Grid size={{ xs: 4 }}>
            <FormAutocomplete<ApplicantSkillsSchema>
              name={`skillSets.${fieldIndex}.skills`}
              options={skillsQuery.data}
              textFieldProps={{ label: d.skills }}
              multiple
            />
          </Grid>
        )}
      </Grid>
      <Grid size={{ xs: 4 }}>
        <FormTextField<ApplicantSkillsSchema>
          name={`skillSets.${fieldIndex}.yearsOfExperience`}
          label={d.yearsOfExperience}
          type="number"
        />
      </Grid>
      <Grid size={{ xs: 8 }}>
        <FormTextField<ApplicantSkillsSchema>
          name={`skillSets.${fieldIndex}.description`}
          label={d.description}
          multiline
          maxRows={4}
        />
      </Grid>
    </>
  );
};

export { SkillSet };
