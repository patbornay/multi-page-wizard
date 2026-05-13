import { d } from "@/utils/dictionary";
import {
  Autocomplete as MuiAutocomplete,
  type AutocompleteProps as MuiAutocompleteProps,
  TextField as MuiTextField,
  type TextFieldProps as MuiTextFieldProps,
} from "@mui/material";
import { forwardRef, type Ref } from "react";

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
  id?: string;
  textFieldProps?: Omit<MuiTextFieldProps, "name" | "error" | "helperText">;
  options: AutocompleteOption[] | undefined;
  error?: string;
  multiple?: boolean;
  errorMessage?: string;
};

type SingleSelectAutocompleteProps = AutocompleteBaseProps & {
  multiple?: false;
  // This is optionally exposed for when the inputs value is being externally controlled
  value?: AutocompleteOption | null;
  onChange?: (value: string | number | null) => void;
  onOptionSelect?: (option: AutocompleteOption | null) => void;
};

type MultipleSelectAutocompleteProps = AutocompleteBaseProps & {
  multiple: true;
  value?: AutocompleteOption[];
  onChange?: (values: (string | number)[]) => void;
  onOptionSelect?: (options: AutocompleteOption[]) => void;
};

type AutocompleteProps =
  | SingleSelectAutocompleteProps
  | MultipleSelectAutocompleteProps;

const Autocomplete = forwardRef(
  (
    // onOptionSelect gets pulled out bc ...props spread in MuiAutocomplete doesn't want it
    // we don't actually use this onOptionSelect as you can see further into the code.
    {
      onOptionSelect,
      errorMessage,
      textFieldProps,
      ...props
    }: AutocompleteProps,
    ref: Ref<HTMLInputElement>,
  ) => {
    const getValue = () => {
      if (props.multiple) {
        // Here we destructure the props once we know which select type we are working with
        // instead of destructuring at the components arg level
        const { value = [], options = [] } =
          props as MultipleSelectAutocompleteProps;
        return (options ?? []).filter((option) =>
          value.some((v) => v.value === option.value),
        );
      }
      return (
        (props.options ?? []).find(
          (option) => option.value === props.value?.value,
        ) ?? null
      );
    };

    const handleChange = (
      _: React.SyntheticEvent,
      newValue: AutocompleteOption | AutocompleteOption[] | null,
    ) => {
      if (props.multiple) {
        // Here we destructure the props once we know which select type we are working with
        // instead of destructuring at the components arg level
        const { onChange, onOptionSelect } =
          props as MultipleSelectAutocompleteProps;
        const selected: AutocompleteOption[] =
          (newValue as AutocompleteOption[]) ?? [];
        onChange?.(selected.map((o) => o.value));
        onOptionSelect?.(selected);
      } else {
        const { onChange, onOptionSelect } =
          props as SingleSelectAutocompleteProps;
        const selected = newValue as AutocompleteOption | null;
        onChange?.(selected?.value ?? null);
        onOptionSelect?.(selected);
      }
    };

    return (
      <MuiAutocomplete<AutocompleteOption, boolean, false, false>
        {...props} // uses loading, disabled, readOnly, multiple etc
        renderInput={(params) => (
          <MuiTextField
            {...params}
            label={textFieldProps?.label}
            inputRef={ref}
            error={!!props.error}
            helperText={errorMessage}
            placeholder={!props.options ? d.defaultLoading : ""}
            slotProps={{
              ...textFieldProps?.slotProps,
              input: {
                ...textFieldProps?.slotProps?.input,
                ...params.InputProps,
                readOnly: props.readOnly,
                endAdornment: props.readOnly
                  ? null
                  : params.InputProps.endAdornment,
              },
            }}
          />
        )}
        value={getValue()}
        onChange={handleChange}
        multiple={props.multiple}
        readOnly={props.readOnly}
        options={props.options ?? []}
      />
    );
  },
);

export { type AutocompleteBaseProps, Autocomplete, type AutocompleteOption };
