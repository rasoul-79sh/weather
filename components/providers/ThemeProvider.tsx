"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getStoredTheme, setStoredTheme, type Theme } from "@/lib/storage";

type ThemeContextType = { theme: Theme; setTheme: (t: Theme) => void; resolved: "light" | "dark" };

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolved, setResolved] = useState<"light" | "dark">("light");

  useEffect(() => {
    setThemeState(getStoredTheme());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const dark =
      theme === "dark" || (theme === "system" && typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setResolved(dark ? "dark" : "light");
    root.classList.remove("light", "dark");
    root.classList.add(dark ? "dark" : "light");
  }, [theme]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    setStoredTheme(t);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolved }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
