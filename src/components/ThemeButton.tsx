import React from "react";
import { getClassFromTheme } from "../utils";
import { useTheme } from "../hooks/useTheme";

function ThemeButton() {
  const { isDark, toggleThemeMode } = useTheme();

  return (
    <button
      className={getClassFromTheme("themeButton", isDark)}
      onClick={() => toggleThemeMode()}
    >
      <div className={getClassFromTheme("themeButtonInner", isDark)} />
    </button>
  );
}

export default ThemeButton;
