import { d } from "@/utils/dictionary";
import {
  Autocomplete as MuiAutocomplete,
  type AutocompleteProps as MuiAutocompleteProps,
  type AutocompleteValue,
  TextField as MuiTextField,
  type TextFieldProps as MuiTextFieldProps,
} from "@mui/material";
import React, { forwardRef, type ReactElement, type Ref } from "react";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Autocomplete, type AutocompleteBaseProps } from "./Autocomplete";

type FormAutocompleteProps<T extends FieldValues> = Omit<
  AutocompleteBaseProps,
  "onChange"
> & {
  // Necessary for linking to RHF form schema
  name: Path<T>;
  // This is optionally exposed for non RHF use, as typically in RHF the onChange behaviour is handled already
  onChange?: (newValue: string | number | null) => void;
};

// This is meant to be the RHF Wrapper around the MUI Autocomplete
// Form autocomplete needs a generic type because it uses a form that will shape that type
const FormAutocomplete = <
  T extends FieldValues,
  Multiple extends boolean = false,
>(
  props: FormAutocompleteProps<T>,
) => {
  const { control, readOnly } = useFormContext<T>();
  return (
    <>
      <Controller
        name={props.name}
        control={control}
        render={({ field, fieldState }) => {
          const selectedOption =
            props.options?.find((opt) => opt.value === field.value) ?? null;
          return (
            <Autocomplete
              value={selectedOption}
              options={props.options}
              onChange={field.onChange}
              readOnly={readOnly}
              error={fieldState.error?.message}
            />
          );
        }}
      />
    </>
  );
};

export { FormAutocomplete };
