
import React from "react";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Typography,
} from "@mui/material";

import {
  Dashboard,
  Collections,
  People,
  Category,
  CalendarMonth,
  Add,
  Palette,
} from "@mui/icons-material";

import { NavLink} from "react-router-dom";

const drawerWidth = 250;

const menuItems = [
  {
    text: "Dashboard",
    icon: <Dashboard />,
    path: "/",
  },
 
  {
    text: "Add Artwork",
    icon: <Add />,
    path: "/addartwork",
  },
  {
    text: "Artists",
    icon: <People />,
    path: "/artists",
  },
  {
    text: "Artworks",
    icon: <Category />,
    path: "/categories",
  },
  {
    text: "Exhibitions",
    icon: <CalendarMonth />,
    path: "/calendar",
  },
];

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        },
      }}
    >
      <Toolbar />

      <Box sx={{ p: 2 }}>

        {/* Sidebar Heading */}
        <Box
          display="flex"
          alignItems="center"
          gap={1}
          mb={3}
        >
          <Palette color="primary" />

          <Typography
            variant="h6"
            fontWeight="bold"
            color="primary"
          >
            Art Gallery
          </Typography>
        </Box>

        {/* Navigation Links */}
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={NavLink}
              to={item.path}
              end={item.path === "/"}
              sx={{
                borderRadius: 2,
                mb: 1,
                color: "text.primary",

                "& .MuiListItemIcon-root": {
                  color: "text.secondary",
                  minWidth: 40,
                },

                "&.active": {
                  bgcolor: "primary.main",
                  color: "#fff",

                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },
                },

                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
