import { forwardRef, type ReactElement, type Ref } from "react";
import { Slider, type SliderProps } from "../base/Slider";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { useFormContext } from "@/features/form/hooks/useFormContext";

type FormSliderProps<T extends FieldValues> = Omit<
  SliderProps,
  "name" | "value" | "onChange"
> & {
  name: Path<T>;
};

const FormSlider = forwardRef(
  <T extends FieldValues>(
    props: FormSliderProps<T>,
    ref: Ref<HTMLInputElement>,
  ) => {
    const { control, readOnly } = useFormContext<T>();

    return (
      <Controller
        name={props.name}
        control={control}
        render={({ field }) => (
          <Slider
            {...props}
            {...field}
            sx={{ width: 1, ...props.sx }}
            disabled={readOnly}
            value={field.value}
            ref={ref}
          />
        )}
      />
    );
  },
) as <T extends FieldValues>(
  props: FormSliderProps<T> & { ref?: Ref<HTMLInputElement> },
) => ReactElement;

export { FormSlider };
