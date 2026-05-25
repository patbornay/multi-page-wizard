import { useFormContext } from "@/features/form/hooks/useFormContext";
import { type ApplicantAdditionalInfoSchema } from "../types/schema";
import { useFieldArray } from "react-hook-form";
import { Chip, Grid, IconButton, Typography } from "@mui/material";
import { d } from "@/utils/dictionary";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import { Fragment } from "react/jsx-runtime";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import { ErrorMessage } from "@/features/form/components/controllers/rhf/FormErrorMessage";
import { useRelationships } from "../hooks.ts/useQueries";

const References = () => {
  const { control, readOnly } = useFormContext<ApplicantAdditionalInfoSchema>();

  const relationshipQuery = useRelationships();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "references",
  });

  const handleAddClick = () => {
    append({
      name: "",
      relationship: "",
      contactInformation: "",
    });
  };

  const handleRemoveClick = (index: number) => {
    remove(index);
  };

  return (
    <>
      <Grid
        id="references"
        sx={{ display: "flex", alignItems: "center" }}
        size={{ xs: 12 }}
      >
        <Typography variant="subtitle2">{d.references}</Typography>
        {!readOnly && (
          <IconButton onClick={handleAddClick} color="success">
            <AddCircleRoundedIcon />
          </IconButton>
        )}
      </Grid>
      {fields.map((field, index) => (
        <Fragment key={field.id}>
          <Grid sx={{ display: "flex", alignItems: "center" }} size={12}>
            <Chip
              label={`${d.reference} ${index + 1}`}
              size="small"
              color="secondary"
            />
            {!readOnly && (
              <IconButton
                onClick={() => handleRemoveClick(index)}
                color="error"
              >
                <RemoveCircleOutlineRoundedIcon />
              </IconButton>
            )}
          </Grid>
          <Grid size={{ xs: 4 }}>
            <FormTextField<ApplicantAdditionalInfoSchema>
              name={`references.${index}.name`}
              label={d.name}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <FormAutocomplete<ApplicantAdditionalInfoSchema>
              name={`references.${index}.relationship`}
              textFieldProps={{ label: d.relationship }}
              options={relationshipQuery.data}
            />
          </Grid>
          <Grid size={{ xs: 4 }}>
            <FormTextField<ApplicantAdditionalInfoSchema>
              name={`references.${index}.contactInformation`}
              label={d.contactInformation}
            />
          </Grid>
        </Fragment>
      ))}
      <Grid size={{ xs: 12 }}>
        <ErrorMessage<ApplicantAdditionalInfoSchema> name="references" />
      </Grid>
    </>
  );
};

export { References };
