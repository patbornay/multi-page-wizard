// Autocomplete.tsx
import { d } from "@/utils/dictionary";
import {
  Autocomplete as MuiAutocomplete,
  type AutocompleteProps as MuiAutocompleteProps,
  type AutocompleteValue,
  TextField as MuiTextField,
} from "@mui/material";
import { forwardRef, type ReactElement, type Ref } from "react";

type AutocompleteOption = {
  label: string;
  value: string | number;
};

type AutocompleteBaseProps = Omit<
  MuiAutocompleteProps<AutocompleteOption, boolean, false, false>,
  "renderInput" | "onChange" | "options" | "multiple" | "value"
> & {
  textFieldProps?: Omit<
    React.ComponentProps<typeof MuiTextField>,
    "name" | "error" | "helperText"
  >;
  options: AutocompleteOption[] | undefined;
  error?: string;
  id?: string;
  readOnly?: boolean;
};

export type SingleAutocompleteProps = AutocompleteBaseProps & {
  multiple?: false;
  value?: AutocompleteOption | null;
  onChange?: (option: AutocompleteOption | null) => void;
};

export type MultipleAutocompleteProps = AutocompleteBaseProps & {
  multiple: true;
  value?: AutocompleteOption[];
  onChange?: (options: AutocompleteOption[]) => void;
};

export type AutocompleteProps =
  | SingleAutocompleteProps
  | MultipleAutocompleteProps;

// This is meant to be the underlyig MUI Component that can be used anywhere
const Autocomplete = forwardRef(
  (
    {
      options,
      textFieldProps,
      onChange,
      multiple = false,
      value,
      error,
      readOnly,
      ...autocompleteProps
    }: AutocompleteProps,
    ref: Ref<HTMLInputElement>,
  ) => {
    const handleChange = (
      _: React.SyntheticEvent,
      newValue: AutocompleteOption | AutocompleteOption[] | null,
    ) => {
      if (multiple) {
        (onChange as MultipleAutocompleteProps["onChange"])?.(
          newValue as AutocompleteOption[],
        );
      } else {
        (onChange as SingleAutocompleteProps["onChange"])?.(
          newValue as AutocompleteOption | null,
        );
      }
    };

    return (
      <MuiAutocomplete<AutocompleteOption, boolean, false, false>
        {...autocompleteProps}
        multiple={multiple}
        options={options ?? []}
        value={
          value ??
          ((multiple ? [] : null) as AutocompleteValue<
            AutocompleteOption,
            boolean,
            false,
            false
          >)
        }
        readOnly={readOnly}
        onChange={handleChange}
        renderInput={(params) => (
          <MuiTextField
            {...textFieldProps}
            {...params}
            inputRef={ref}
            error={!!error}
            helperText={error}
            placeholder={!options ? d.defaultLoading : ""}
            slotProps={{
              input: {
                ...params.InputProps,
                readOnly,
                endAdornment: readOnly ? null : params.InputProps.endAdornment,
              },
            }}
          />
        )}
      />
    );
  },
) as (
  props: AutocompleteProps & { ref?: Ref<HTMLInputElement> },
) => ReactElement;

export { Autocomplete, type AutocompleteOption };
