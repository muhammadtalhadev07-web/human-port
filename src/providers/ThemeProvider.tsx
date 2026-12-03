"use client";

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from "react";

/* Dark-only site: the theme toggle is removed. This provider exists only
   so existing imports keep working; it always reports dark and never
   adds a light-mode class. */
type ThemeContextType = {
  isLight: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  isLight: false,
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove("light-mode");
    localStorage.removeItem("hovs-theme");
  }, []);

  return (
    <ThemeContext.Provider value={{ isLight: false, toggleTheme: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
}
