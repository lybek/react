import React, { createContext, useState } from "react";

export interface IThemeContext {
  theme: {
    isDark: boolean;
  };
  toggleThemeMode: () => void;
}

export const ThemeContext = createContext<IThemeContext>({
  theme: { isDark: false },
  toggleThemeMode: () => {},
});

const ThemeContextProvider = ({ children }: React.PropsWithChildren) => {
  const [theme, setTheme] = useState({ isDark: false });

  const toggleThemeMode = () => setTheme({ isDark: !theme.isDark });
  return (
    <ThemeContext.Provider value={{ theme, toggleThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};
export default ThemeContextProvider;
