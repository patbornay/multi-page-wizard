import {
  FormControl,
  FormControlLabel,
  type FormControlLabelProps,
  Checkbox as MuiCheckbox,
  type CheckboxProps as MuiCheckboxProps,
  useTheme,
} from "@mui/material";
import { forwardRef, type Ref } from "react";

export type CheckboxProps = Omit<MuiCheckboxProps, "defaultChecked"> & {
  label?: string;
  labelPlacement?: FormControlLabelProps["labelPlacement"];
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
};

const Checkbox = forwardRef(
  (
    {
      label,
      labelPlacement = "end",
      error,
      helperText,
      disabled,
      ...checkboxProps
    }: CheckboxProps,
    ref: Ref<HTMLInputElement>,
  ) => {
    const theme = useTheme();

    const checkbox = (
      <MuiCheckbox
        {...checkboxProps}
        slotProps={{
          input: { ref: ref },
        }}
        sx={{
          color: error ? "error.main" : undefined,
          "&.Mui-checked": {
            color: error ? "error.main" : undefined,
          },
        }}
      />
    );

    return (
      <FormControl error={error}>
        {label ? (
          <FormControlLabel
            sx={{
              "& .MuiFormControlLabel-label": {
                color: error ? theme.palette.error.main : "inherit",
              },
            }}
            disabled={disabled}
            control={checkbox}
            label={label}
            labelPlacement={labelPlacement}
          />
        ) : (
          checkbox
        )}
      </FormControl>
    );
  },
);

Checkbox.displayName = "Checkbox";

export { Checkbox };
