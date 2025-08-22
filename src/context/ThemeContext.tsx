import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { temaClaro, temaEscuro } from "../theme"

const ThemeContext = createContext({
  darkMode: false,
  theme: temaClaro,
  toggleTheme: () => {},
});

import { ReactNode } from "react";

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("darkMode").then((value) => {
      if (value !== null) setDarkMode(value === "true");
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("darkMode", darkMode ? "true" : "false");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{
      darkMode,
      theme: darkMode ? temaEscuro : temaClaro,
      toggleTheme,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeApp() {
  return useContext(ThemeContext);
}