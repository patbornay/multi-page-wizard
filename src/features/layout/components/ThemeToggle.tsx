import { d } from "@/utils/dictionary";
import ContrastOutlinedIcon from "@mui/icons-material/ContrastOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import React, { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Typography, useColorScheme } from "@mui/material";
import { FormMenu } from "@/features/form/components/controllers/rhf/FormMenu";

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

const ThemeToggle = () => {
  const { mode, setMode } = useColorScheme();

  const methods = useForm<FormValues>({
    defaultValues: {
      selectedOption: mode ?? "system",
    },
  });
  const selected = methods.watch("selectedOption") as
    | "system"
    | "light"
    | "dark";

  useEffect(() => {
    setMode(selected);
  }, [selected, setMode]);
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
