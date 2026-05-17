import { Link } from "@/components/Link";
import { createTheme } from "@mui/material";

const theme = createTheme({
  colorSchemes: {
    light: true,
    dark: {
      palette: {
        background: {
          default: "#1a1a1a",
          paper: "#242424",
        },
      },
    },
  },
  components: {
    MuiLink: {
      defaultProps: {
        component: Link,
      },
    },
    MuiTextField: {
      defaultProps: {
        slotProps: {
          inputLabel: {
            shrink: true,
          },
        },
      },
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: Link,
      },
    },
  },
});

export { theme };
