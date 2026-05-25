import { useNavigate } from "react-router";
import { useApplicantAdditionalInforStore } from "./hooks.ts/useAdditionalInfoStore";
import {
  applicantAdditionalInfoDefaults,
  applicantAdditionalInfoSchema,
  type ApplicantAdditionalInfoSchema,
} from "./types/schema";
import type { SubmitHandler } from "react-hook-form";
import { Form } from "@/features/form/components/controllers/rhf/Form";
import { d } from "@/utils/dictionary";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { Grid } from "@mui/material";
import { FormTextField } from "@/features/form/components/controllers/rhf/FormTextField";
import { FormDatePicker } from "@/features/form/components/controllers/rhf/FormDatePicker";
import { FormSlider } from "@/features/form/components/controllers/rhf/FormSlider";
import { References } from "./components/References";

const ApplicantAdditionalInfoPage = () => {
  return (
    <>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={{ xs: 12 }}
        spacing={2}
        container
      >
        <Grid size={{ xs: 6 }}>
          <FormTextField<ApplicantAdditionalInfoSchema>
            name="portfolioLink"
            label={d.portfolioLink}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <FormDatePicker<ApplicantAdditionalInfoSchema>
            name="availabilityToStart"
            label={d.availabilityToStart}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <FormSlider<ApplicantAdditionalInfoSchema>
            name="salaryExpectations"
            label={d.salaryExpectations}
            min={30000}
            max={250000}
            unit="$"
            step={5000}
          />
        </Grid>

        <References />
      </Grid>
    </>
  );
};

type ApplicantAdditionalInfoProps = {
  readOnly?: boolean;
};
const ApplicantAdditionalInfoProvider = ({
  readOnly,
}: ApplicantAdditionalInfoProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useApplicantAdditionalInforStore();

  const handleSubmit: SubmitHandler<ApplicantAdditionalInfoSchema> = (data) => {
    updateFormData(data);
    navigate("/applicant/review");
  };

  return (
    <Form
      title={d.additionalInfo}
      schema={applicantAdditionalInfoSchema}
      defaultValues={applicantAdditionalInfoDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <ApplicantAdditionalInfoPage />
    </Form>
  );
};
export { ApplicantAdditionalInfoProvider as ApplicantAdditionalInfo };
