import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

/* =========================
   PROVIDER
========================= */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/* =========================
   CUSTOM HOOK (IMPORTANT)
========================= */
export function useTheme() {
  return useContext(ThemeContext);
}
