// TextField.tsx
import { forwardRef, type ReactElement, type Ref } from "react";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import {
  TextField,
  type TextFieldProps,
} from "@/features/form/components/controllers/base/TextField";

type FormTextFieldProps<T extends FieldValues> = Omit<
  TextFieldProps,
  "name" | "error" | "helperText"
> & {
  name: Path<T>;
};

/**
 * This is to tell react that the forwardRef function returns a React Element
 */
type FormTextFieldComponent = <T extends FieldValues>(
  props: FormTextFieldProps<T> & { ref?: Ref<HTMLInputElement> },
) => ReactElement;

const FormTextField = forwardRef(
  <T extends FieldValues>(
    { name, ...props }: FormTextFieldProps<T>,
    ref: Ref<HTMLInputElement>,
  ) => {
    const { control, readOnly } = useFormContext<T>();
    console.log("textfield readOnly state: ", readOnly);
    return (
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <TextField
            {...props}
            {...field}
            ref={ref}
            error={!!error}
            helperText={error?.message}
            slotProps={{
              ...props?.slotProps,
              input: {
                ...props?.slotProps?.input,
                readOnly,
                ...(readOnly && { type: undefined }),
              },
            }}
          />
        )}
      />
    );
  },
) as FormTextFieldComponent;

export { FormTextField };
