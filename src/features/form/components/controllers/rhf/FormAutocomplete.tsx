import {
  Controller,
  useWatch,
  Watch,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { useFormContext } from "@/features/form/hooks/useFormContext";
import {
  Autocomplete,
  type AutocompleteBaseProps,
  type AutocompleteOption,
} from "@/features/form/components/controllers/base/Autocomplete";

type FormAutocompleteBaseProps<T extends FieldValues> = Omit<
  AutocompleteBaseProps,
  "onChange" | "value"
> & {
  name: Path<T>;
  showWatch?: boolean;
};

type SingleSelectFormAutocompleteProps<T extends FieldValues> =
  FormAutocompleteBaseProps<T> & {
    multiple?: false;
    onChange?: (value: string | number | null) => void;
    onOptionSelect?: (option: AutocompleteOption | null) => void;
  };

type MultipleSelectFormAutocompleteProps<T extends FieldValues> =
  FormAutocompleteBaseProps<T> & {
    multiple: true;
    onChange?: (values: (string | number)[]) => void;
    onOptionSelect?: (options: AutocompleteOption[]) => void;
  };

type FormAutocompleteProps<T extends FieldValues> =
  | SingleSelectFormAutocompleteProps<T>
  | MultipleSelectFormAutocompleteProps<T>;

const FormAutocomplete = <T extends FieldValues>(
  props: FormAutocompleteProps<T>,
) => {
  const { control, readOnly } = useFormContext<T>();
  const watch = useWatch({ name: props.name });
  return (
    <Controller
      name={props.name}
      control={control}
      render={({ field, fieldState }) => {
        console.log("field.value", field.value); // ← what is this?
        if (props.multiple) {
          const selectedOptions = (props.options ?? []).filter((opt) => {
            const values: (string | number)[] = field.value ?? [];
            return values.includes(opt.value);
          });
          return (
            <>
              <Autocomplete
                multiple
                options={props.options}
                value={selectedOptions}
                onChange={(values) => {
                  field.onChange(values);
                  props.onChange?.(values);
                }}
                onOptionSelect={props.onOptionSelect}
                readOnly={readOnly}
                error={fieldState.error?.message}
              />
              {props.showWatch ? watch : <></>}
            </>
          );
        }

        const selectedOption =
          props.options?.find((opt) => opt.value === field.value) ?? null;
        return (
          <>
            <Autocomplete
              options={props.options}
              value={selectedOption}
              onChange={(value) => {
                field.onChange(value);
                props.onChange?.(value);
              }}
              onOptionSelect={props.onOptionSelect}
              readOnly={readOnly}
              error={fieldState.error?.message}
            />
            {props.showWatch ? watch : <></>}
          </>
        );
      }}
    />
  );
};

export { FormAutocomplete };
