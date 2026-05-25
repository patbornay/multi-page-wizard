import { useFormContext } from "@/features/form/hooks/useFormContext";
import { type ApplicantHistorySchema } from "../types/schema";
import { useFieldArray } from "react-hook-form";
import { Chip, Grid, IconButton, Typography } from "@mui/material";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import { Fragment } from "react/jsx-runtime";
import { d } from "@/utils/dictionary";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { ErrorMessage } from "@/features/form/components/controllers/rhf/FormErrorMessage";

const PreviousEmployers = () => {
  const { control, readOnly } = useFormContext<ApplicantHistorySchema>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "previousEmployers",
  });

  const handleAddClick = () => {
    append({ jobTitle: "", employerName: "", responsibilities: "" });
  };

  const handleRemoveClick = (index: number) => {
    remove(index);
  };

  return (
    <>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={12}
        id="previousEmployers"
      >
        <Typography variant="subtitle2">{d.previousEmployers}:</Typography>
        {!readOnly && (
          <IconButton onClick={handleAddClick} color="success">
            <AddCircleRoundedIcon />
          </IconButton>
        )}
      </Grid>
      {fields.map((field, index) => (
        <Grid spacing={2} container size={{ xs: 12 }} key={field.id}>
          <Grid
            sx={{ display: "flex", alignItems: "center" }}
            size={{ xs: 12 }}
          >
            <Chip
              label={`${d.employer} #${index + 1}:`}
              size="small"
              color="secondary"
            />
            {!readOnly && (
              <IconButton
                color="error"
                onClick={() => handleRemoveClick(index)}
              >
                <RemoveCircleOutlineRoundedIcon />
              </IconButton>
            )}
          </Grid>
          <Grid size={{ xs: 6 }}>
            <FormTextField<ApplicantHistorySchema>
              name={`previousEmployers.${index}.employerName`}
              label={d.employerName}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <FormTextField<ApplicantHistorySchema>
              name={`previousEmployers.${index}.jobTitle`}
              label={d.jobTitle}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FormTextField<ApplicantHistorySchema>
              name={`previousEmployers.${index}.responsibilities`}
              label={d.responsibilities}
              multiline
              maxRows={4}
            />
          </Grid>
        </Grid>
      ))}
      <Grid size={{ xs: 12 }}>
        <ErrorMessage<ApplicantHistorySchema> name="previousEmployers" />
      </Grid>
    </>
  );
};

export { PreviousEmployers };
