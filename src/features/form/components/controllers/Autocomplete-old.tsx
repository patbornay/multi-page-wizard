import { useFormContext } from "@/features/form/hooks/useFormContext";
import { d } from "@/utils/dictionary";
import {
  type AutocompleteValue,
  Autocomplete as MuiAutocomplete,
  type AutocompleteProps as MuiAutocompleteProps,
  TextField as MuiTextField,
} from "@mui/material";
import { forwardRef, type ReactElement, type Ref } from "react";
import { Controller, type FieldValues, type Path } from "react-hook-form";

/**
 * Represents an autocomplete option that has a label and value
 */
type AutocompleteOption = {
  label: string;
  value: string | number;
};

/**
 * Base props represents the props shared between the sub types of autocomplete props
 */
type AutocompleteBaseProps<T extends FieldValues> = Omit<
  MuiAutocompleteProps<AutocompleteOption, boolean, false, false>,
  "renderInput" | "onChange" | "options" | "multiple"
> & {
  name: Path<T>;
  textFieldProps?: Omit<
    React.ComponentProps<typeof MuiTextField>,
    "name" | "error" | "helperText"
  >;
  options: AutocompleteOption[] | undefined;
};

/**
 * The varient where the multiple flag is false
 */
type SingleAutocompleteProps<T extends FieldValues> =
  AutocompleteBaseProps<T> & {
    multiple?: false;
    onOptionSelect?: (option: AutocompleteOption | null) => void;
  };

/**
 * The varient where the multiple flag is true
 */
type MultipleAutocompleteProps<T extends FieldValues> =
  AutocompleteBaseProps<T> & {
    multiple: true;
    onOptionSelect?: (options: AutocompleteOption[]) => void;
  };

/**
 * The union of the sub types of base autocomplete props for clean representation, untill
 * distinction is necessary
 */
type AutocompleteProps<T extends FieldValues> =
  | SingleAutocompleteProps<T>
  | MultipleAutocompleteProps<T>;

/**
 * Autocomplete with forwardRef if the consumer needs access to the DOM element under the hood
 * that makes this input
 *
 * @params AutocompleteProps and ref
 */
const Autocomplete = forwardRef(
  <T extends FieldValues, Multiple extends boolean = false>(
    {
      name,
      options,
      textFieldProps,
      onOptionSelect,
      multiple = false as Multiple,
      ...autocompleteProps
    }: AutocompleteProps<T>,
    ref: Ref<HTMLInputElement>,
  ) => {
    const { control, readOnly } = useFormContext<T>();

    return (
      <Controller
        name={name}
        control={control}
        render={({
          field: { onChange, value, ...field },
          fieldState: { error },
        }) => {
          const getValue = (): AutocompleteValue<
            AutocompleteOption,
            boolean,
            false,
            false
          > => {
            if (multiple) {
              return (options ?? []).filter((option) =>
                Array.isArray(value) ? value.includes(option.value) : false,
              );
            }
            return (
              (options ?? []).find((option) => option.value === value) ?? null
            );
          };

          const handleChange = (
            _: React.SyntheticEvent,
            newValue: AutocompleteOption | AutocompleteOption[] | null,
          ) => {
            if (multiple) {
              const selected = newValue as AutocompleteOption[];
              onChange(selected.map((o) => o.value));
              (
                onOptionSelect as MultipleAutocompleteProps<T>["onOptionSelect"]
              )?.(selected);
            } else {
              const selected = newValue as AutocompleteOption | null;
              onChange(selected?.value ?? "");
              (
                onOptionSelect as SingleAutocompleteProps<T>["onOptionSelect"]
              )?.(selected);
            }
          };

          return (
            <MuiAutocomplete<AutocompleteOption, boolean, false, false>
              {...autocompleteProps}
              {...field}
              multiple={multiple}
              options={options ?? []}
              value={getValue()}
              readOnly={readOnly}
              id={name}
              onChange={handleChange}
              renderInput={(params) => (
                <MuiTextField
                  {...textFieldProps}
                  {...params}
                  inputRef={ref}
                  error={!!error}
                  helperText={error?.message}
                  placeholder={!options ? d.defaultLoading : ""}
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      readOnly,
                      endAdornment: readOnly
                        ? null
                        : params.InputProps.endAdornment,
                    },
                  }}
                />
              )}
            />
          );
        }}
      />
    );
  },
) as <T extends FieldValues>(
  props: AutocompleteProps<T> & { ref?: Ref<HTMLInputElement> },
) => ReactElement;

export { Autocomplete, type AutocompleteOption };
