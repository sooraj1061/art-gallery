
import React from "react";
import { Box, Toolbar } from "@mui/material";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default"
      }}
    >
      {/* Top Navbar */}
      <Navbar />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { xs: "100%", md: "calc(100% - 250px)" },
          minWidth: 0,
          p: { xs: 2, sm: 3, md: 4 },
          mt: 0
        }}
      >
        {/* Space for fixed Navbar */}
        <Toolbar />

        {/* Page Content */}
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
