import { useContext } from "react";
import { Colors } from "@/constants/theme";
import { ThemeContext } from "@/context/ThemeContext";

export function useTheme() {
  const { colorScheme, isDark, toggleTheme, setTheme } = useContext(ThemeContext);
  const theme = Colors[colorScheme ?? "light"];

  return {
    theme,
    isDark,
    toggleTheme,
    setTheme,
  };
}
