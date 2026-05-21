import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
} from "@mui/material";
import LoadingButton from "@mui/material/Button";
import { d } from "@/utils/dictionary";
import { useApplicantWrapperStore } from "@/features/employee/wrapper/hooks/useApplicantWrapperStore";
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
import { applicantSchema } from "../types/applicantSchema";
import { showSnack } from "@/utils/showSnack";
import { getErrorMessage } from "@/utils/getErrorMessage";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { useNavigate } from "react-router";
import { wait } from "@/utils/wait";
import { employeePersonalInfoDefaults } from "../../personal-info/types/schema";
import { employeeHistorySchemaDefaults } from "../../history/types/schema";
import { employeeSkillsDefaults } from "../../skills/types/schema";
import { employeeAdditionalInfoDefaults } from "../../additional-info/types/schema";
import { employeeReviewDefaults } from "../../review/types/schema";

const SummaryDialog = () => {
  const navigate = useNavigate();
  // its open behaviour is else where which is why it is using a contextual form state as opposed to useState
  const { summaryDialogOpen, updateSummaryDialogOpen } =
    useApplicantWrapperStore();

  const submitEmployeeMutation = useSubmitEmployee();
  const {
    formData: employeePersonalInfoFormData,
    updateFormData: updatePersonalInfo,
  } = useEmployeePersonalInfoStore();
  const { formData: employeeHistoryFormData, updateFormData: updateHistory } =
    useEmployeeHistoryStore();
  const { formData: employeeSkillsFormData, updateFormData: updateSkills } =
    useEmployeeSkillsStore();
  const {
    formData: employeeAdditionalInfoFormData,
    updateFormData: updateAdditionalInfo,
  } = useEmployeeAdditionalInforStore();
  const {
    formData: employeeReviewFormData,
    updateFormData: updateReview,
    updateIsSubmitted,
  } = useEmployeeReviewStore();

  const allFormData = {
    ...employeePersonalInfoFormData,
    ...employeeHistoryFormData,
    ...employeeSkillsFormData,
    ...employeeAdditionalInfoFormData,
    ...employeeReviewFormData,
  };

  const handleClose = async () => {
    if (!submitEmployeeMutation.isPending) {
      (document.activeElement as HTMLElement)?.blur(); // React warning to release focus before hiding elements
      updateSummaryDialogOpen(false);
    }
  };

  const onSubmit = () => {
    try {
      applicantSchema.parse(allFormData);
      submitEmployeeMutation.mutate(undefined, {
        onSuccess: async () => {
          handleClose();
          updateIsSubmitted(false);
          updatePersonalInfo(employeePersonalInfoDefaults);
          updateHistory(employeeHistorySchemaDefaults);
          updateSkills(employeeSkillsDefaults);
          updateAdditionalInfo(employeeAdditionalInfoDefaults);
          updateReview(employeeReviewDefaults);
          await wait();
          navigate("/success");
        },
      });
    } catch (error) {
      showSnack(getErrorMessage(error), { variant: "error" });
    }
  };

  return (
    <Dialog
      open={summaryDialogOpen}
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
          onClick={() => {
            onSubmit();
          }}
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
