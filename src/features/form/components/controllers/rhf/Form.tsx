import {
  Button,
  Grid,
  IconButton,
  Typography,
  type ButtonProps,
  type IconButtonProps,
} from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormProps,
} from "react-hook-form";
import type { FormContext } from "../../../types/formContext";
import { useConfirmContext } from "@/features/confirm/hooks/useConfirmContext";
import type { ReactNode } from "react";
import type { ZodType } from "zod";
import { d } from "@/utils/dictionary";
import { FormErrorSummary } from "./FormErrorSummary";
import { FormReadOnlyContext } from "../../FormReadOnlyContext";

type FormProps<T extends FieldValues> = {
  children: ReactNode;
  schema: ZodType<T, any>;
  title?: string;
  onSubmit: SubmitHandler<T>;
  onError?: SubmitErrorHandler<T>;
  slotProps?: {
    submitButtonProps?: ButtonProps;
    resetButtonProps?: Partial<IconButtonProps>;
    formContainerProps?: Partial<typeof Grid>;
  };
  showResetButton?: boolean;
  mode?: UseFormProps<T>["mode"];
  submitButtonText?: string;
  values?: UseFormProps<T>["values"];
  defaultValues: DefaultValues<T>;
  readOnly?: boolean;
};

const Form = <T extends FieldValues>({
  readOnly = false,
  ...props
}: FormProps<T>) => {
  const confirmContext = useConfirmContext();

  const form = useForm<T>({
    mode: props.mode ?? "all",
    values: props.values,
    defaultValues: props.defaultValues,
    resolver: zodResolver(props.schema),
  });

  const handleConfirm = () => {
    form.reset(props.defaultValues);
  };

  const handleResetFormClick = async () => {
    await confirmContext({
      onConfirm: handleConfirm,
    });
  };

  // This adds a readOnly mode to the form values
  const extendedForm: FormContext<T> = {
    ...form,
    readOnly,
  };

  return (
    <FormProvider {...extendedForm}>
      <FormReadOnlyContext.Provider value={readOnly}>
        <Grid
          container
          spacing={2}
          component="form"
          onSubmit={form.handleSubmit(props.onSubmit, props.onError)}
          {...props.slotProps?.formContainerProps}
        >
          {props.title && (
            <Grid
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
              size={{ xs: 12 }}
            >
              <Typography variant="h6">{props.title}</Typography>
              {props.showResetButton && !readOnly && (
                <IconButton
                  onClick={handleResetFormClick}
                  color="inherit"
                  {...props.slotProps?.resetButtonProps}
                >
                  <RestartAltOutlinedIcon />
                </IconButton>
              )}
            </Grid>
          )}

          <Grid size={{ xs: 12 }}>
            <FormErrorSummary />
          </Grid>

          {props.children}

          {!readOnly && (
            <Grid>
              <Button
                type="submit"
                variant="contained"
                {...props.slotProps?.submitButtonProps}
              >
                {props.submitButtonText ??
                  props?.slotProps?.submitButtonProps?.children ??
                  d.submit}
              </Button>
            </Grid>
          )}
        </Grid>
      </FormReadOnlyContext.Provider>
    </FormProvider>
  );
};

export { Form };
