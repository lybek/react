import { useContext } from "react";
import { ThemeContext } from "../themeContext";

export const useTheme = () => {
  const {
    theme: { isDark },
    toggleThemeMode,
  } = useContext(ThemeContext);

  return { isDark, toggleThemeMode };
};
