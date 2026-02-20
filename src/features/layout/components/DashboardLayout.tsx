import { useTheme as muiUseTheme } from "@mui/material/styles";
import { useStore } from "../hooks/useStore";
import {
  Box,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import MuiAppBar from "@mui/material/AppBar";
import { DRAWER_WIDTH } from "@/utils/constants";
import MenuIcon from "@mui/icons-material/Menu";
import { d } from "@/utils/dictionary";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeSelectProvider";

const DashboardLayout = () => {
  const muiTheme = muiUseTheme();
  const { theme: themeSelection } = useTheme();

  const { drawerOpen, updateDrawerOpen } = useStore();

  const handleDrawerOpen = () => {
    updateDrawerOpen(false);
  };

  const handleDrawerClose = () => {
    updateDrawerOpen(false);
  };

  const muiAppBarStyles = {
    transition: muiTheme.transitions.create(["margin", "width"], {
      easing: muiTheme.transitions.easing.sharp,
      duration: muiTheme.transitions.duration.leavingScreen,
    }),
    ...(drawerOpen && {
      width: `calc(100% - ${DRAWER_WIDTH}px)`,
      marginLeft: `${DRAWER_WIDTH}px`,
      transition: muiTheme.transitions.create(["margin", "width"], {
        easing: muiTheme.transitions.easing.easeOut,
        duration: muiTheme.transitions.duration.enteringScreen,
      }),
    }),
  };
  return (
    <Box sx={{ display: "flex" }}>
      <MuiAppBar
        position="fixed"
        // not sure about all this styles here
        sx={muiAppBarStyles}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              mr: 2,
              ...(drawerOpen && { display: "none" }),
            }}
          >
            <MenuIcon />
          </IconButton>

          <Stack
            sx={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: 1,
              alignItems: "center",
            }}
          >
            <Typography variant="h6" noWrap component="div">
              {d.dashboard}
            </Typography>
            <ThemeToggle />
          </Stack>
        </Toolbar>
      </MuiAppBar>
      <Drawer></Drawer>
      <Box>{themeSelection}</Box>
    </Box>
  );
};

export { DashboardLayout };
