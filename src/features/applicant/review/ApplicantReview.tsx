import { Form } from "@/features/form/components/controllers/rhf/Form";
import { Box, Grid, Stack, Typography } from "@mui/material";
import {
  applicantReviewDefaults,
  applicantReviewSchema,
  type ApplicantReviewSchema,
} from "./types/schema";
import { d } from "@/utils/dictionary";
import { useApplicantReviewStore as useApplicantReviewStore } from "./hooks/useReviewStore";
import type { SubmitHandler } from "react-hook-form";
import { useApplicantWrapperStore } from "../wrapper/hooks/useApplicantWrapperStore";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { useTermsAndConditions } from "./hooks/useQueries";
import { FormCheckbox } from "@/features/form/components/controllers/rhf/FormCheckbox";

const ApplicantReviewPage = () => {
  const termsAndConditionsQuery = useTermsAndConditions();

  return (
    <>
      <Grid>
        <Stack
          sx={{
            gap: 2,
            maxHeight: 400,
            overflow: "scroll",
          }}
        >
          {termsAndConditionsQuery.data?.map((item) => (
            <Box key={item.title}>
              <Typography variant="h6">{item.title}</Typography>
              <Typography variant="body1">{item.content}</Typography>
            </Box>
          ))}
        </Stack>
      </Grid>
      <Grid size={{ xs: 12 }}>
        <FormCheckbox<ApplicantReviewSchema>
          name="termsAndConditionsAccepted"
          label={`${d.iAcceptTermsAndConditions}`}
        />
      </Grid>
    </>
  );
};

type ApplicantReviewProviderProps = {
  readOnly?: boolean;
};

const ApplicantReviewProvider = ({
  readOnly,
}: ApplicantReviewProviderProps) => {
  const { formData, updateFormData, updateIsSubmitted } =
    useApplicantReviewStore();
  const { updateSummaryDialogOpen } = useApplicantWrapperStore();

  const handleSubmit: SubmitHandler<ApplicantReviewSchema> = (data) => {
    updateFormData(data);
    updateSummaryDialogOpen(true);
    updateIsSubmitted(true);
  };

  const handleError = () => {
    updateIsSubmitted(true);
  };

  return (
    <Form
      title={d.review}
      schema={applicantReviewSchema}
      defaultValues={applicantReviewDefaults}
      values={formData}
      slotProps={{
        submitButtonProps: { startIcon: <SendOutlinedIcon /> },
      }}
      onSubmit={handleSubmit}
      onError={handleError}
      readOnly={readOnly}
    >
      <ApplicantReviewPage />
    </Form>
  );
};

export { ApplicantReviewProvider as ApplicantReview };
