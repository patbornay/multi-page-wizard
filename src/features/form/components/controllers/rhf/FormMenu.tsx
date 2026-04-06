import { useFormContext } from "@/features/form/hooks/useFormContext";
import { Controller, type FieldValues, type Path } from "react-hook-form";
import { Menu, type MenuProps } from "../base/Menu";

/**
 * Props for FormMenu. Identical to MenuProps but replaces `value` and `onChange`
 * with a `name` field that connects to the parent form state via react-hook-form.
 *
 * @template T - The shape of the form values object.
 */
type FormMenuProps<T extends FieldValues> = Omit<
  MenuProps,
  "value" | "onChange"
> & { name: Path<T> };

/**
 * A form-aware wrapper around the base Menu component.
 *
 * Previously, the menu component was tightly coupled to react-hook-form,
 * meaning it could only ever be used inside a form context. This wrapper
 * restores that behaviour for cases where you do want form integration, while
 * leaving the base Menu free of that dependency.
 *
 * It bridges react-hook-form's Controller field (which gives you `field.value`
 * and `field.onChange`) into the plain `value` / `onChange` props that Menu
 * expects. From Menu's perspective, it has no idea it's inside a form.
 *
 * This is a reusable Menu component that leverages RHF.
 *
 * Must be used inside a `FormProvider`.
 *
 * @example
 * <FormProvider {...methods}>
 *  <FormMenu<FormValues> name=""
 */
const FormMenu = <T extends FieldValues>({
  name,
  ...props
}: FormMenuProps<T>) => {
  const { control } = useFormContext<T>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Menu {...props} value={field.value} onChange={field.onChange} />
      )}
    />
  );
};

export { FormMenu };
