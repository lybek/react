import React from "react";
import ThemeContextProvider from "../themeContext";
import Home from "./Home";

function App() {
  return (
    <ThemeContextProvider>
      <Home />
    </ThemeContextProvider>
  );
}

export default App;
