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
import { useStore } from "@/features/employee/wrapper/hooks/useStore";

const SummaryDialog = () => {
  // its open behaviour is else where which is why it is using a contextual form state as opposed to useState
  const { summaryDialogOpen, updateSummaryDialogOpen } = useStore();

  const handleClose = () => {
    // if (!createMutation.isPending) {
    updateSummaryDialogOpen(false);
    // }
  };

  return (
    <Dialog
      open={summaryDialogOpen}
      component="form"
      onSubmit={() => {}}
      fullWidth
      maxWidth="md"
      onClose={() => {}}
    >
      <DialogTitle>{d.confirmInformation}</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <div>Employee personal info component</div>
        <Divider />
        <div>Employee history</div>
        <Divider />
        <div>Employee skills</div>
        <Divider />
        <div>Employee additional information</div>
        <Divider />
        <div>Employee review</div>
        <Divider />
      </DialogContent>
      <DialogActions>
        <Button>{d.close}</Button>
        <LoadingButton>{d.submit}</LoadingButton>
      </DialogActions>
    </Dialog>
  );
};

export { SummaryDialog };
