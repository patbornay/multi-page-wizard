import { Box, IconButton, Menu as MuiMenu } from "@mui/material";
import MenuItem, {
  type MenuItemProps as MuiMenuItemProps,
} from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import { type SxProps } from "@mui/material/styles";
import {
  bindPopover,
  bindTrigger,
  usePopupState,
} from "material-ui-popup-state/hooks";
import { type ReactNode } from "react";

/**
 * Represents a signle option in the menu.
 */
export type MenuOption = {
  value: string | number;
  label: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
};

/**
 * Represents the properties exp
 */
export type MenuProps = {
  options: MenuOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  renderLabel?: (option: MenuOption) => ReactNode;
  MenuItemProps?: MuiMenuItemProps;
  className?: string;
  sx?: SxProps;
};

/**
 * A generic, uncontrolled menu component build on top of MUI.
 *
 * This component is intentionally decoupled from any form library - it accepts a plain `value`
 * and `onChange` prop, making it usable anywhere regardless of whether a form is involved. The
 * trigger is an IconButton that displays the left icon of the currently select option.
 *
 * If no option is selected (i.e. `value` is undefined or doesn't match any option), the
 * IconButton will render empty. Consider providing a default value upstream to avoid this.
 *
 * Base menu component. Manages its own open/close state internally via
 * `usePopupState`. Controlled externally only in terms of the selected value.
 */
const Menu = ({
  options,
  value,
  onChange,
  renderLabel,
  MenuItemProps,
  className,
  sx,
}: MenuProps) => {
  const state = usePopupState({ variant: "popover", popupId: "menu" });
  const selectedOption = options.find((o) => o.value === value);

  return (
    <>
      <MuiMenu {...bindPopover(state)}>
        {options.map((option) => (
          <MenuItem
            key={option.value}
            {...MenuItemProps}
            className={className}
            selected={value === option.value}
            disabled={option.disabled}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              paddingX: 1,
              ...sx,
            }}
            onClick={() => {
              onChange?.(option.value);
              state.close();
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {option.leftIcon}
              {renderLabel ? (
                renderLabel(option)
              ) : (
                <Typography sx={{ paddingX: 1, textAlign: "left" }}>
                  {option.label}
                </Typography>
              )}
            </Box>
            {option.rightIcon}
          </MenuItem>
        ))}
      </MuiMenu>
      <IconButton {...bindTrigger(state)}>
        {selectedOption?.leftIcon}
      </IconButton>
    </>
  );
};

export { Menu };
