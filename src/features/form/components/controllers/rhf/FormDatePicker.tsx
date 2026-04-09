import { useFormContext } from "@/features/form/hooks/useFormContext";
import { type ReactElement, type Ref } from "react";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { forwardRef } from "react";
import { DatePicker, type DatePickerProps } from "../base/DatePicker";

type FormDatePickerProps<T extends FieldValues> = Omit<
  DatePickerProps,
  "name" | "value" | "onChange"
> & {
  name: Path<T>;
};

const FormDatePicker = forwardRef(
  <T extends FieldValues>(
    { name, ...datePickerProps }: FormDatePickerProps<T>,
    ref: Ref<HTMLDivElement>,
  ) => {
    const { control, readOnly } = useFormContext<T>();

    const isValidDate = (val: unknown): val is Date =>
      val instanceof Date && !isNaN(val.getTime());

    return (
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          const dateValue = isValidDate(value)
            ? value
            : value
              ? new Date(value as string)
              : null;

          return (
            <DatePicker
              {...datePickerProps}
              ref={ref}
              value={dateValue}
              onChange={(newValue) => {
                const finalValue = isValidDate(newValue)
                  ? newValue.toISOString()
                  : newValue;
                onChange(finalValue);
              }}
              disableOpenPicker={readOnly}
              readOnly={readOnly}
              error={!!error}
              helperText={error?.message}
              slotProps={{
                ...datePickerProps.slotProps,
                textField: {
                  ...datePickerProps.slotProps?.textField,
                  name,
                },
              }}
            />
          );
        }}
      />
    );
  },
) as <T extends FieldValues>(
  props: FormDatePickerProps<T> & { ref?: Ref<HTMLDivElement> },
) => ReactElement;

export { FormDatePicker };
