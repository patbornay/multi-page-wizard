import { d } from "@/utils/dictionary";
import ContrastOutlinedIcon from "@mui/icons-material/ContrastOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import React, { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Typography } from "@mui/material";
import { FormMenu } from "@/features/form/components/controllers/form/FormMenu";
import { useTheme, type Theme } from "./ThemeSelectProvider";

/**
 * The shape of how an menu option in the theme toggle is represented
 */
export interface Option {
  value: string | number;
  label: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode; // kinda weird how theres a right icon that doesn't get used
  disabled?: boolean;
}

/**
 * The shape of the internal form state for the theme toggle.
 */
interface FormValues {
  selectedOption: string;
}

const menuOptions: Option[] = [
  {
    value: "system",
    label: d.system,
    leftIcon: <ContrastOutlinedIcon />,
  },
  {
    value: "light",
    label: d.light,
    leftIcon: <WbSunnyOutlinedIcon />,
  },
  {
    value: "dark",
    label: d.dark,
    leftIcon: <DarkModeOutlinedIcon />,
  },
];

/**
 * A self-contained theme toggle that lets the user switch between system,
 * light, and dark mode.
 *
 * It uses FormMenu (and therefore react-hook-form) to manage the selected
 * value. Note that the form value is currently local to this component — if
 * you need the selected theme to affect the rest of the app, you should either
 * watch the field and call a theme setter (e.g. via useEffect + methods.watch),
 * or lift the form state up and pass the value down.
 *
 * TODO: Its overkill to use RHF when right now a context to pass the selected theme
 * to gobal reach is enough. It may help later on when a settings page including
 * theme is implemented
 */
const ThemeToggle = () => {
  const { setTheme } = useTheme();
  const methods = useForm<FormValues>({
    defaultValues: {
      selectedOption: "system",
    },
  });

  useEffect(() => {
    const subscription = methods.watch((values) => {
      setTheme(values.selectedOption as Theme);
    });
    return () => subscription.unsubscribe();
  }, [methods, setTheme]);

  return (
    <FormProvider {...methods}>
      <form>
        <FormMenu<FormValues>
          name="selectedOption"
          options={menuOptions}
          renderLabel={(option) => (
            <Typography sx={{ paddingX: 1 }}>{option.label}</Typography>
          )}
        />
      </form>
    </FormProvider>
  );
};

export { ThemeToggle };
