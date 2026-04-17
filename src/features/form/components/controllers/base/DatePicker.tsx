import { type SxProps, type Theme } from "@mui/material";
import {
  DatePicker as MuiDatePicker,
  type DatePickerProps as MuiDatePickerProps,
} from "@mui/x-date-pickers";
import { forwardRef } from "react";

export type DatePickerProps = MuiDatePickerProps & {
  // MUI exposes these only via slotProps.textField; lifted here for convenience
  error?: boolean;
  helperText?: string;
};

const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(
  ({ sx, error, helperText, slotProps, ...datePickerProps }, ref) => {
    const defaultSx: SxProps<Theme> = {
      width: 1,
      ...sx,
    };

    return (
      <MuiDatePicker
        {...datePickerProps}
        ref={ref}
        sx={defaultSx}
        slotProps={{
          ...slotProps,
          textField: {
            ...slotProps?.textField,
            error,
            helperText,
          },
        }}
      />
    );
  },
);

DatePicker.displayName = "DatePicker";

export { DatePicker };
