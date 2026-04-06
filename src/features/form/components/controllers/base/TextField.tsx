import {
  TextField as MuiTextField,
  type InputBaseComponentProps,
  type TextFieldProps as MuiTextFieldProps,
} from "@mui/material";
import { forwardRef, type Ref } from "react";
import type { Path } from "react-hook-form";
import { NumericFormat, PatternFormat } from "react-number-format";

// maybe support TFN?
type FormatType = "number" | "phoneNumber" | "currency" | undefined;

// possible split in this type
type TextFieldProps = MuiTextFieldProps & {
  format?: FormatType;
};

type CustomNumberFormatProps = InputBaseComponentProps & {
  onChange: (event: { target: { name: string; value: string } }) => void;
};

type CreateNumberFormatConfigArg = {
  format?: string;
  mask?: string;
  thousandSeparator?: boolean;
  allowEmptyFormatting?: boolean;
};

const createNumberFormat = (formatConfig: CreateNumberFormatConfigArg = {}) => {
  const NumberFormat = (
    props: Omit<CustomNumberFormatProps, "ref">,
    ref: Ref<HTMLInputElement>,
  ) => {
    const { onChange, name, ...other } = props;
    const handleValueChange = (values: { value: string }) => {
      onChange({
        target: {
          name,
          value: values.value,
        },
      });
    };
    const Component = formatConfig.format ? PatternFormat : NumericFormat;

    return (
      <Component
        {...other}
        {...formatConfig}
        format={formatConfig.format ?? ""}
        getInputRef={ref}
        onValueChange={handleValueChange}
      />
    );
  };

  // MUi's inputComponent API requires the component to accept a ref
  return forwardRef<HTMLInputElement, CustomNumberFormatProps>(NumberFormat);
};

const formatComponents = {
  number: createNumberFormat({
    thousandSeparator: false,
  }),
  phoneNumber: createNumberFormat({
    format: "(###) ###-###-###",
    allowEmptyFormatting: true,
    mask: "_",
  }),
  currency: createNumberFormat({
    thousandSeparator: true,
  }),
};

const TextField = forwardRef(
  (props: TextFieldProps, ref: Ref<HTMLInputElement>) => {
    return (
      <MuiTextField
        {...props}
        inputRef={ref}
        sx={{ width: 1, ...props.sx }}
        slotProps={{
          ...props?.slotProps,
          input: {
            ...props?.slotProps?.input,
            inputComponent: props.format
              ? formatComponents[props.format]
              : undefined,
          },
        }}
      />
    );
  },
);

export { TextField, type TextFieldProps, type FormatType };
