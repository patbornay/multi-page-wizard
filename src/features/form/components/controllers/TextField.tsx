import { TextField as MuiTextField } from "@mui/material";

const TextField = () => {
  return (
    <MuiTextField
      {...textFieldProps}
      {...field}
      inputRef={ref}
      error={!!error}
      helperText={error?.message}
      sx={defaultSx}
      slotProps={{
        ...textFieldProps?.slotProps,
        input: {
          ...textFieldProps?.slotProps?.input,
          inputComponent: getInputComponent(format),
          readOnly,
          ...(readOnly && { type: undefined }),
        },
      }}
    />
  );
};

export { TextField };
