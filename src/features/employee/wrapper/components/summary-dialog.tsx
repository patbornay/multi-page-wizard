import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { d } from "../../../../utils/dictionary";

const SummaryDialog = () => {
  return (
    <Dialog
      open={true}
      component="form"
      onSubmit={() => {}}
      fullWidth
      maxWidth="md"
      onClose={() => {}}
    >
      <DialogTitle>{d.confirmInformation}</DialogTitle>
      <DialogContent>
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
