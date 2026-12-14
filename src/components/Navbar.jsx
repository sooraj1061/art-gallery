
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Tooltip,
  Badge,
} from "@mui/material";

import {
  Brightness4,
  Brightness7,
  Notifications,
  Palette,
} from "@mui/icons-material";

import { useThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
        zIndex: 1201,
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, md: 4 },
        }}
      >
        {/* Logo */}
        <Box display="flex" alignItems="center" gap={1}>
          <Palette
            sx={{ fontSize: 32, color: "primary.main" }}
          />

          <Typography
            variant="h5"
            fontWeight="bold"
            color="primary.main"
          >
            Artistry
          </Typography>
        </Box>

        {/* Right Side Actions */}
        <Box display="flex" alignItems="center" gap={2}>
          {/* Theme Toggle */}
          <Tooltip title="Toggle Theme">
            <IconButton onClick={toggleTheme} color="inherit">
              {mode === "light" ? (
                <Brightness4 />
              ) : (
                <Brightness7 />
              )}
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton color="inherit">
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile */}
          <Tooltip title="Admin Profile">
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 38,
                height: 38,
                fontWeight: "bold",
              }}
            >
              S
            </Avatar>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
