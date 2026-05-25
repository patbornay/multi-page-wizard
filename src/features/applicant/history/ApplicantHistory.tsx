import { useNavigate } from "react-router";
import { useApplicantHistoryStore } from "./hooks/useApplicantHistoryStore";
import { useWatch, type SubmitHandler } from "react-hook-form";
import {
  ReasonForLeavingEnum,
  applicantHistorySchema,
  applicantHistorySchemaDefaults,
  type ApplicantHistorySchema,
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

const ApplicantHistoryPage = () => {
  const employmentStatusesQuery = useEmploymentStatuses();
  const reasonsForLeavingQuery = useReasonsForLeaving();
  const educationLevelQuery = useEducationLevels();

  const { control } = useFormContext<ApplicantHistorySchema>();

  const reasonsForLeavingPreviousJobs = useWatch({
    control,
    name: "reasonsForLeavingPreviousJobs",
  });

  return (
    <>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<ApplicantHistorySchema>
          name="currentEmploymentStatus"
          options={employmentStatusesQuery.data}
          textFieldProps={{ label: d.currentEmploymentStatus }}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<ApplicantHistorySchema>
          name="highestDegreeObtained"
          options={educationLevelQuery.data}
          textFieldProps={{ label: d.highestDegreeObtained }}
        />
      </Grid>
      <Grid size={{ xs: 6 }}>
        <FormAutocomplete<ApplicantHistorySchema>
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
          <FormTextField<ApplicantHistorySchema>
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

type ApplicantHistoryProviderProps = { readOnly?: boolean };
const ApplicantHistoryProvider = ({
  readOnly,
}: ApplicantHistoryProviderProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useApplicantHistoryStore();

  const handleSubmit: SubmitHandler<ApplicantHistorySchema> = (data) => {
    updateFormData(data);
    navigate("/applicant/skills");
  };

  return (
    <Form
      title={d.history}
      schema={applicantHistorySchema}
      defaultValues={applicantHistorySchemaDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <ApplicantHistoryPage />
    </Form>
  );
};

export { ApplicantHistoryProvider as ApplicantHistory };
