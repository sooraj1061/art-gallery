

import React, {
  createContext,
  useContext,
  useState
} from "react";

import {
  ThemeProvider,
  createTheme
} from "@mui/material/styles";

import CssBaseline from "@mui/material/CssBaseline";

// Create Context
const ThemeContext = createContext();

// Custom Hook
export const useThemeContext = () => {
  return useContext(ThemeContext);
};

// Theme Provider
const CustomThemeProvider = ({ children }) => {

  const [mode, setMode] = useState("light");

  // Toggle Theme
  const toggleTheme = () => {
    setMode((prevMode) =>
      prevMode === "light" ? "dark" : "light"
    );
  };

  // Create Material UI Theme
  const theme = createTheme({
    palette: {
      mode: mode,

      primary: {
        main: "#7952b3"
      },

      secondary: {
        main: "#e0a96d"
      },

      background: {
        default:
          mode === "light" ? "#f7f5fa" : "#121212",

        paper:
          mode === "light" ? "#ffffff" : "#1e1e1e"
      }
    },

    typography: {
      fontFamily: "Poppins, sans-serif"
    },

    shape: {
      borderRadius: 12
    }
  });

  return (
    <ThemeContext.Provider
      value={{ mode, toggleTheme }}
    >
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default CustomThemeProvider;
