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

/**
 * This is a representation of an autocomplete option
 * Yes its possible in the future we may need more than this but that maybe case for some new autocomplete type
 */
type AutocompleteOption = {
  // The displayed value on the autocomplete
  label: string;
  // The idenfier used for this option
  value: string | number;
};

/**
 * Represents the props passed down to the MuiAutocomplete and Textfield in this component
 * Omit reasons:
 * - renderInput, not exposing this the rendered input will be a mui text field
 * - onChange, overridden with one that uses AutocompleteOption (tbd multiple varients)
 * - options, overridden to use AutocompleteOption
 * - multiple, overridden by varients (tbd)
 * - value, to use AutocompleteOption
 * TextFieldProps Omit reasons:
 * - not sure actually, changing the type to typeof MuiTextField seems to be fine
 *
 */
type AutocompleteBaseProps = Omit<
  MuiAutocompleteProps<AutocompleteOption, boolean, false, false>,
  "renderInput" | "onChange" | "options" | "multiple"
> & {
  textFieldProps?: Omit<MuiTextFieldProps, "name" | "error" | "helperText">;
  options: AutocompleteOption[] | undefined;
  error?: string;
  id?: string;
  readOnly?: boolean;
  multiple?: boolean;
  onChange: (newValue: string | number | null) => void;
  // This is optionally exposed for when the inputs value is being externally controlled
  value?: AutocompleteOption | null;
};

const Autocomplete = (props: AutocompleteBaseProps) => {
  const handleChange = (
    _: React.SyntheticEvent,
    newValue: AutocompleteOption | AutocompleteOption[] | null,
  ) => {
    if (props.multiple) {
      //multi select flag tbd MuiAutocomplete onChange already expects
      // array version of singular option
    } else {
      const selected = newValue as AutocompleteOption | null;
      props.onChange?.(selected?.value ?? null);
    }
  };

  return (
    <MuiAutocomplete<AutocompleteOption, boolean, false, false>
      {...props} //uses loading, disabled, readOnly, multiple etc
      renderInput={(params) => (
        <MuiTextField
          {...props.textFieldProps}
          {...params}
          //inputRef={ref}
          error={!!props.error}
        />
      )}
      onChange={handleChange}
      multiple={props.multiple}
      readOnly={props.readOnly}
      options={props.options ?? []}
    />
  );
};

export { type AutocompleteBaseProps, Autocomplete };
