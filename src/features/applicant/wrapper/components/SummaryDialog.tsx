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
import { useApplicantWrapperStore } from "@/features/applicant/wrapper/hooks/useApplicantWrapperStore";
import { ApplicantPersonalInfo } from "../../personal-info/ApplicantPersonalInfoPage";
import { ApplicantHistory } from "../../history/ApplicantHistory";
import { ApplicantSkills } from "../../skills/ApplicantSkills";
import { ApplicantAdditionalInfo } from "../../additional-info/ApplicantAdditionalInfo";
import { ApplicantReview } from "../../review/ApplicantReview";
import { useApplicantPersonalInfoStore } from "../../personal-info/hooks/useApplicantPersonInfoStore";
import { useApplicantHistoryStore } from "../../history/hooks/useApplicantHistoryStore";
import { useApplicantSkillsStore } from "../../skills/hooks/useApplicantSkillsStore";
import { useApplicantAdditionalInforStore } from "../../additional-info/hooks.ts/useAdditionalInfoStore";
import { useApplicantReviewStore } from "../../review/hooks/useReviewStore";
import { useSubmitApplicant } from "../hooks/useMutations";
import { applicantSchema } from "../types/applicantSchema";
import { showSnack } from "@/utils/showSnack";
import { getErrorMessage } from "@/utils/getErrorMessage";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { useNavigate } from "react-router";
import { wait } from "@/utils/wait";
import { applicantPersonalInfoDefaults } from "../../personal-info/types/schema";
import { applicantHistorySchemaDefaults } from "../../history/types/schema";
import { applicantSkillsDefaults } from "../../skills/types/schema";
import { applicantAdditionalInfoDefaults } from "../../additional-info/types/schema";
import { applicantReviewDefaults } from "../../review/types/schema";

const SummaryDialog = () => {
  const navigate = useNavigate();
  // its open behaviour is else where which is why it is using a contextual form state as opposed to useState
  const { summaryDialogOpen, updateSummaryDialogOpen } =
    useApplicantWrapperStore();

  const submitApplicantMutation = useSubmitApplicant();
  const {
    formData: applicantPersonalInfoFormData,
    updateFormData: updatePersonalInfo,
  } = useApplicantPersonalInfoStore();
  const { formData: applicantHistoryFormData, updateFormData: updateHistory } =
    useApplicantHistoryStore();
  const { formData: applicantSkillsFormData, updateFormData: updateSkills } =
    useApplicantSkillsStore();
  const {
    formData: applicantAdditionalInfoFormData,
    updateFormData: updateAdditionalInfo,
  } = useApplicantAdditionalInforStore();
  const {
    formData: applicantReviewFormData,
    updateFormData: updateReview,
    updateIsSubmitted,
  } = useApplicantReviewStore();

  const allFormData = {
    ...applicantPersonalInfoFormData,
    ...applicantHistoryFormData,
    ...applicantSkillsFormData,
    ...applicantAdditionalInfoFormData,
    ...applicantReviewFormData,
  };

  const handleClose = async () => {
    if (!submitApplicantMutation.isPending) {
      (document.activeElement as HTMLElement)?.blur(); // React warning to release focus before hiding elements
      updateSummaryDialogOpen(false);
    }
  };

  const onSubmit = () => {
    try {
      applicantSchema.parse(allFormData);
      submitApplicantMutation.mutate(undefined, {
        onSuccess: async () => {
          handleClose();
          updateIsSubmitted(false);
          updatePersonalInfo(applicantPersonalInfoDefaults);
          updateHistory(applicantHistorySchemaDefaults);
          updateSkills(applicantSkillsDefaults);
          updateAdditionalInfo(applicantAdditionalInfoDefaults);
          updateReview(applicantReviewDefaults);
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
        <ApplicantPersonalInfo readOnly />
        <Divider />
        <ApplicantHistory readOnly />
        <Divider />
        <ApplicantSkills readOnly />
        <Divider />
        <ApplicantAdditionalInfo readOnly />
        <Divider />
        <ApplicantReview readOnly />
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
          loading={submitApplicantMutation.isPending}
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
