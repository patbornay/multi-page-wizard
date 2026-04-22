import { useFormContext } from "@/features/form/hooks/useFormContext";
import { type EmployeeHistorySchema } from "../types/schema";
import { useFieldArray } from "react-hook-form";
import { calculatePastDate } from "@/utils/calculatePastDate";
import { Chip, Grid, IconButton, Typography } from "@mui/material";
import { d } from "@/utils/dictionary";
import AddCircleRoundedIcon from "@mui/icons-material/AddCircleRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import { Fragment } from "react/jsx-runtime";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { FormDatePicker } from "@/features/form/components/controllers/rhf/FormDatePicker";
import { ErrorMessage } from "@hookform/error-message";

const EducationalInstitutions = () => {
  const { control, readOnly } = useFormContext<EmployeeHistorySchema>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "educationalInstitutions",
  });

  const handleAddClick = () => {
    append({
      institutionName: "",
      degree: "",
      fieldOfStudy: "",
      graduationYear: calculatePastDate(1),
    });
  };

  const handleRemoveClick = (index: number) => {
    remove(index);
  };

  return (
    <>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={{ xs: 12 }}
        id="educationalInstitutions"
        container
      >
        <Typography variant="subtitle2">{d.educationalInstitutions}</Typography>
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
              label={`${d.educationalInstitutions} #${index + 1}`}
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
            <FormTextField<EmployeeHistorySchema>
              name={`educationalInstitutions.${index}.degree`}
              label={d.degree}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <FormTextField<EmployeeHistorySchema>
              name={`educationalInstitutions.${index}.fieldOfStudy`}
              label={d.fieldOfStudy}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <FormTextField<EmployeeHistorySchema>
              name={`educationalInstitutions.${index}.institutionName`}
              label={d.institutionName}
            />
          </Grid>
          <Grid size={{ xs: 6 }}>
            <FormDatePicker<EmployeeHistorySchema>
              name={`educationalInstitutions.${index}.graduationYear`}
              label={d.degree}
              maxDate={new Date()}
              minDate={calculatePastDate(100)}
            />
          </Grid>
        </Grid>
      ))}
      <Grid size={{ xs: 12 }}>
        <ErrorMessage<EmployeeHistorySchema> name="previousEmployers" />
      </Grid>
    </>
  );
};

export { EducationalInstitutions };
