import { useNavigate } from "react-router";
import { useEmployeeHistoryStore } from "./hooks/useEmployeeHistoryStore";
import { useWatch, type SubmitHandler } from "react-hook-form";
import {
  ReasonForLeavingEnum,
  employeeHistorySchema,
  employeeHistorySchemaDefaults,
  type EmployeeHistorySchema,
} from "./types/schema";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { d } from "@/utils/dictionary";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import {
  useEducationLevels,
  useEmploymentStatuses,
  useReasonsForLeaving,
} from "./hooks/useQueries";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Grid } from "@mui/material";
import { FormAutocomplete } from "@/features/form/components/controllers/rhf/FormAutocomplete";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { PreviousEmployers } from "./components/PreviousEmployers";
import { EducationalInstitutions } from "./components/EducationalInstitutions";

const EmployeeHistoryPage = () => {
  const employmentStatusesQuery = useEmploymentStatuses();
  const reasonsForLeavingQuery = useReasonsForLeaving();
  const educationLevelQuery = useEducationLevels();

  const { control } = useFormContext<EmployeeHistorySchema>();

  const reasonsForLeavingPreviousJobs = useWatch({
    control,
    name: "reasonsForLeavingPreviousJobs",
  });

  return (
    <>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<EmployeeHistorySchema>
          name="currentEmploymentStatus"
          options={employmentStatusesQuery.data}
          textFieldProps={{ label: d.currentEmploymentStatus }}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<EmployeeHistorySchema>
          name="highestDegreeObtained"
          options={educationLevelQuery.data}
          textFieldProps={{ label: d.highestDegreeObtained }}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<EmployeeHistorySchema>
          name="reasonsForLeavingPreviousJobs"
          options={reasonsForLeavingQuery.data}
          textFieldProps={{ label: d.reasonsForLeavingPreviousJobs }}
          multiple={true}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        {reasonsForLeavingPreviousJobs.includes(
          ReasonForLeavingEnum.enum.OTHER,
        ) && (
          <FormTextField<EmployeeHistorySchema>
            name="otherReasonsForLeaving"
            label={d.otherReasonsForLeaving}
            multiline
            maxRows={4}
          />
        )}
      </Grid>

      <PreviousEmployers />
      <EducationalInstitutions />
    </>
  );
};

type EmployeeHistoryProviderProps = { readOnly?: boolean };
const EmployeeHistoryProvider = ({
  readOnly,
}: EmployeeHistoryProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useEmployeeHistoryStore();

  const handleSubmit: SubmitHandler<EmployeeHistorySchema> = (data) => {
    updateFormData(data);
    navigate("/employee/skills");
  };

  return (
    <Form
      title={d.history}
      schema={employeeHistorySchema}
      defaultValues={employeeHistorySchemaDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <EmployeeHistoryPage />
    </Form>
  );
};

export { EmployeeHistoryProvider as EmployeeHistory };
