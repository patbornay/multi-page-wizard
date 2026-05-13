import { useFormContext } from "@/features/form/hooks/useFormContext";
import { FormControl, type FormControlLabelProps } from "@mui/material";
import { forwardRef, type ReactElement, type Ref } from "react";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { Checkbox, type CheckboxProps } from "../base/Checkbox";
import { ErrorMessage } from "./FormErrorMessage";

type FormCheckboxProps<T extends FieldValues> = Omit<
  CheckboxProps,
  "name" | "checked" | "error" | "disabled"
> & {
  name: Path<T>;
  label?: string;
  labelPlacement?: FormControlLabelProps["labelPlacement"];
  helperText?: string;
};

const FormCheckbox = forwardRef(
  <T extends FieldValues>(
    {
      name,
      label,
      labelPlacement = "end",
      helperText,
      ...checkboxProps
    }: FormCheckboxProps<T>,
    ref: Ref<HTMLInputElement>,
  ) => {
    const { control, readOnly } = useFormContext<T>();

    return (
      <Controller
        name={name}
        control={control}
        render={({
          field: { value, onChange, ...field },
          fieldState: { error },
        }) => (
          <FormControl error={!!error}>
            <Checkbox
              {...checkboxProps}
              {...field}
              name={name}
              label={label}
              labelPlacement={labelPlacement}
              checked={!!value}
              onChange={(event) => onChange(event.target.checked)}
              error={!!error}
              disabled={readOnly}
              ref={ref}
            />
            {(error || helperText) && <ErrorMessage<T> name={name} />}
          </FormControl>
        )}
      />
    );
  },
) as <T extends FieldValues>(
  props: FormCheckboxProps<T> & { ref?: Ref<HTMLInputElement> },
) => ReactElement;

export { FormCheckbox };
