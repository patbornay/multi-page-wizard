import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { d } from "@/utils/dictionary";
import { useEmployeeWrapperStore } from "@/features/employee/wrapper/hooks/useEmployeeWrapperStore";
import { EmployeePersonalInfo } from "../../personal-info/EmployeePersonalInfoPage";
import { EmployeeHistory } from "../../history/EmployeeHistory";
import { EmployeeSkills } from "../../skills/EmployeeSkills";
import { EmployeeAdditionalInfo } from "../../additional-info/EmployeeAdditionalInfo";
import { EmployeeReview } from "../../review/EmployeeReview";
import { useEmployeePersonalInfoStore } from "../../personal-info/hooks/useEmployeePersonInfoStore";
import { useEmployeeHistoryStore } from "../../history/hooks/useEmployeeHistoryStore";
import { useEmployeeSkillsStore } from "../../skills/hooks/useEmployeeSkillsStore";
import { useEmployeeAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { useEmployeeReviewStore } from "../../review/hooks/useReviewStore";
import { useSubmitEmployee } from "../hooks/useMutations";
import { employeeSchema } from "../types/employeeSchema";
import { showSnack } from "@/utils/showSnack";
import { getErrorMessage } from "@/utils/getErrorMessage";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import type React from "react";

const SummaryDialog = () => {
  // its open behaviour is else where which is why it is using a contextual form state as opposed to useState
  const { summaryDialogOpen, updateSummaryDialogOpen } =
    useEmployeeWrapperStore();

  const submitEmployeeMutation = useSubmitEmployee();

  const { formData: employeePersonalInfoFormData } =
    useEmployeePersonalInfoStore();
  const { formData: employeeHistoryFormData } = useEmployeeHistoryStore();
  const { formData: employeeSkillsFormData } = useEmployeeSkillsStore();
  const { formData: employeeAdditionalInfoFormData } =
    useEmployeeAdditionalInforStore();
  const { formData: employeeReviewFormData } = useEmployeeReviewStore();

  const allFormData = {
    ...employeePersonalInfoFormData,
    ...employeeHistoryFormData,
    ...employeeSkillsFormData,
    ...employeeAdditionalInfoFormData,
    ...employeeReviewFormData,
  };

  const handleClose = () => {
    console.log("handle close");
    if (!submitEmployeeMutation.isPending) {
      updateSummaryDialogOpen(false);
    }
  };

  const onSubmit = (e: React.SubmitEvent<HTMLDivElement>) => {
    e.preventDefault();
    try {
      employeeSchema.parse(allFormData);
      submitEmployeeMutation.mutate(undefined, { onSuccess: handleClose });
    } catch (error) {
      showSnack(getErrorMessage(error), { variant: "error" });
    }
  };

  return (
    <Dialog
      open={summaryDialogOpen}
      component="form"
      onSubmit={(event) => onSubmit(event)}
      fullWidth
      maxWidth="md"
      onClose={handleClose}
    >
      <DialogTitle>{d.confirmInformation}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <EmployeePersonalInfo readOnly />
        <Divider />
        <EmployeeHistory readOnly />
        <Divider />
        <EmployeeSkills readOnly />
        <Divider />
        <EmployeeAdditionalInfo readOnly />
        <Divider />
        <EmployeeReview readOnly />
        <Divider />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit">
          {d.close}
        </Button>
        <LoadingButton
          type="submit"
          loading={submitEmployeeMutation.isPending}
          variant="contained"
          startIcon={<SendOutlinedIcon />}
        >
          {d.submit}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
};

export { SummaryDialog };
