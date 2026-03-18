import { useTheme as muiUseTheme } from "@mui/material/styles";
import { useStore } from "../hooks/useStore";
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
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
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ListItemIcon from "@mui/material/ListItemIcon";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import { Outlet } from "react-router";

/**
 * Represents the dashboard layout which contains a tool bar which displays
 * the sidebar navigation. Along with the dashboard heading and theme toggle.
 *
 * The sidebar is a drawer component containing options
 * @returns
 */
const DashboardLayout = () => {
  const muiTheme = muiUseTheme();
  const { theme: themeSelection } = useTheme();

  const { drawerOpen, updateDrawerOpen } = useStore();

  const handleDrawerOpen = () => {
    updateDrawerOpen(true);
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
      <MuiAppBar position="fixed" sx={muiAppBarStyles}>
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
      {/* Side menu */}
      <Drawer
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
          },
        }}
        variant="persistent"
        anchor="left"
        open={drawerOpen}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            padding: muiTheme.spacing(0, 1),
            ...muiTheme.mixins.toolbar,
            justifyContent: "flex-end",
          }}
        >
          <IconButton onClick={handleDrawerClose}>
            <ChevronLeftIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton href="/employee/personal-info">
              <ListItemIcon>
                <BadgeOutlinedIcon />
              </ListItemIcon>
              <ListItemText primary={d.newEmployee} />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
      {/* Main content */}
      <Box
        component={"main"}
        sx={{
          flexGrow: 1,
          padding: muiTheme.spacing(3),
          transition: muiTheme.transitions.create("margin", {
            easing: muiTheme.transitions.easing.sharp,
            duration: muiTheme.transitions.duration.leavingScreen,
          }),
          marginLeft: `-${DRAWER_WIDTH}px`,
          ...(drawerOpen && {
            transition: muiTheme.transitions.create("margin", {
              easing: muiTheme.transitions.easing.easeOut,
              duration: muiTheme.transitions.duration.enteringScreen,
            }),
            marginLeft: 0,
          }),
        }}
      >
        <Box sx={{ ...muiTheme.mixins.toolbar }} />
        <Paper sx={{ padding: 3 }}>
          <Outlet />
        </Paper>
      </Box>
    </Box>
  );
};

export { DashboardLayout };
