import { useNavigate } from "react-router";
import { useEmployeeAdditionalInforStore } from "./hooks.ts/useAdditionalInfoStore";
import {
  employeeAdditionalInfoDefaults,
  employeeAdditionalInfoSchema,
  type EmployeeAdditionalInfoSchema,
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

const EmployeeAdditionalInfoPage = () => {
  return (
    <>
      <Grid
        sx={{ display: "flex", alignItems: "center" }}
        size={{ xs: 12 }}
        spacing={2}
        container
      >
        <Grid size={{ xs: 6 }}>
          <FormTextField<EmployeeAdditionalInfoSchema>
            name="portfolioLink"
            label={d.portfolioLink}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <FormDatePicker<EmployeeAdditionalInfoSchema>
            name="availabilityToStart"
            label={d.availabilityToStart}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <FormSlider<EmployeeAdditionalInfoSchema>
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

type EmployeeAdditionalInfoProps = {
  readOnly?: boolean;
};
const EmployeeAdditionalInfoProvider = ({
  readOnly,
}: EmployeeAdditionalInfoProps) => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useEmployeeAdditionalInforStore();

  const handleSubmit: SubmitHandler<EmployeeAdditionalInfoSchema> = (data) => {
    updateFormData(data);
    navigate("/employee/review");
  };

  return (
    <Form
      title={d.additionalInfo}
      schema={employeeAdditionalInfoSchema}
      defaultValues={employeeAdditionalInfoDefaults}
      values={formData}
      submitButtonText={d.saveAndContinue}
      slotProps={{
        submitButtonProps: { startIcon: <ArrowForwardIosRoundedIcon /> },
      }}
      onSubmit={handleSubmit}
      readOnly={readOnly}
    >
      <EmployeeAdditionalInfoPage />
    </Form>
  );
};
export { EmployeeAdditionalInfoProvider as EmployeeAdditionalInfo };
