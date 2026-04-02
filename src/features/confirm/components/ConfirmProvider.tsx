import { type ConfirmOptions } from "@/features/confirm/types/confirmOptions";
import { LoadingButton } from "@mui/lab";
import type { ModalProps } from "@mui/material";
type DialogProps = {
  open: boolean;
  options: ConfirmOptions;
  onCancel: () => void;
  onConfirm: () => Promise<void>;
  onClose: ModalProps["onClose"];
  loading?: boolean;
};
import {
  Button,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Dialog as MuiDialog,
} from "@mui/material";
import { useCallback, useState, type ReactNode } from "react";
import { ConfirmContext } from "./ConfirmContext";
import { d } from "@/utils/dictionary";
const Dialog = ({
  open,
  options,
  onCancel,
  onConfirm,
  onClose,
  loading,
}: DialogProps) => {
  const { title, content, confirmationText, cancellationText } = options;

  const handleConfirm = async () => {
    await onConfirm();
  };

  return (
    <MuiDialog
      disableRestoreFocus
      fullWidth
      maxWidth="xs"
      open={open}
      onClose={!loading ? onClose : undefined}
    >
      {title && <DialogTitle>{title}</DialogTitle>}
      {content && (
        <DialogContent>
          <DialogContentText>{content}</DialogContentText>
        </DialogContent>
      )}

      <DialogActions>
        <Button onClick={onCancel} color="inherit">
          {cancellationText}
        </Button>
        <LoadingButton
          color="primary"
          variant="contained"
          loading={loading}
          onClick={handleConfirm}
        >
          {confirmationText}
        </LoadingButton>
      </DialogActions>
    </MuiDialog>
  );
};

type ConfirmProviderProps = {
  children: ReactNode;
  defaultOptions?: ConfirmOptions;
};

type ResolveRejectFunction = (value?: unknown) => void;

const ConfirmProvider = ({
  children,
  defaultOptions,
}: ConfirmProviderProps) => {
  const [options, setOptions] = useState<ConfirmOptions>({});
  const [isLoading, setIsLoading] = useState(false);

  const [resolveReject, setResolveReject] = useState<ResolveRejectFunction[]>(
    [],
  );

  const [resolve, reject] = resolveReject;

  const confirm = useCallback((optionsArg = {}) => {
    return new Promise((resolveArg, rejectArg) => {
      setOptions(optionsArg);
      setResolveReject([resolveArg, rejectArg]);
    });
  }, []);

  const handleClose = useCallback(() => {
    setIsLoading(false);
    setResolveReject([]);
    if (options.onClose) {
      options.onClose();
    }
  }, [options]);

  const handleCancel = useCallback(() => {
    if (reject) {
      reject();
    }
    reject();
    handleClose();
  }, [reject, handleClose]);

  const handleConfirm = useCallback(async () => {
    setIsLoading(true);
    if (resolve) {
      resolve();
    }
    if (options.onConfirm) {
      await options.onConfirm();
      handleClose();
    }
  }, [handleClose, options, resolve]);

  return (
    <>
      <ConfirmContext.Provider value={confirm}>
        {children}
      </ConfirmContext.Provider>
      <Dialog
        open={resolveReject.length === 2}
        options={{
          title: d.confirmAction,
          content: `${d.pleaseConfirmYouWouldLikeToProcess}.`,
          confirmationText: d.ok,
          cancellationText: d.cancel,
          ...defaultOptions,
          ...options,
        }}
        onClose={handleClose}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        loading={isLoading}
      />
    </>
  );
};

export { ConfirmProvider };
