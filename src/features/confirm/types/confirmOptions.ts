import { type ReactNode } from "react";

/**
 * Options for the global confirm dialog.
 * Use via the `useConfirm()` hook
 *
 * @example
 * const confirm = useConfirm();
 * await confirm({
 *  title: "Reset form?",
 *  confirmationText: "Yes, reset",
 *  onConfirmation: () => form.reset(),
 * });
 */
type ConfirmOptions = {
  title?: ReactNode;
  content?: ReactNode;
  confirmationText?: ReactNode;
  cancellationText?: ReactNode;
  onClose?: () => void;
  onConfirm?: () => Promise<void> | void;
};

export { type ConfirmOptions };
