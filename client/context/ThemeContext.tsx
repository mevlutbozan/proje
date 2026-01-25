import React, { createContext, useState, useEffect, useCallback, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme as useSystemColorScheme } from "react-native";

type ColorScheme = "light" | "dark";

interface ThemeContextType {
  colorScheme: ColorScheme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (scheme: ColorScheme) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  colorScheme: "light",
  isDark: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

const THEME_STORAGE_KEY = "@75soft_theme";

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useSystemColorScheme();
  const [colorScheme, setColorScheme] = useState<ColorScheme>(systemColorScheme === "dark" ? "dark" : "light");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        setColorScheme(saved);
      }
    } catch (error) {
      console.error("Failed to load theme:", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const saveTheme = async (scheme: ColorScheme) => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, scheme);
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  };

  const setTheme = useCallback((scheme: ColorScheme) => {
    setColorScheme(scheme);
    saveTheme(scheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const newScheme = colorScheme === "light" ? "dark" : "light";
    setTheme(newScheme);
  }, [colorScheme, setTheme]);

  return (
    <ThemeContext.Provider
      value={{
        colorScheme,
        isDark: colorScheme === "dark",
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
