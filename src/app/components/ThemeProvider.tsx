"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type ThemeKey = "light" | "sepia" | "dark";

export const THEME_STORAGE_KEY = "portfolio:selected-theme";

export const isThemeKey = (value: string | null): value is ThemeKey =>
  value === "light" || value === "sepia" || value === "dark";

type ThemeContextValue = {
  themeKey: ThemeKey;
  themeReady: boolean;
  selectTheme: (key: ThemeKey) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  themeKey: "light",
  themeReady: false,
  selectTheme: () => {},
});

const applyThemeToDocument = (key: ThemeKey) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = key;
  root.style.colorScheme = key === "dark" ? "dark" : "light";
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeKey, setThemeKey] = useState<ThemeKey>("light");
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const initial: ThemeKey = isThemeKey(savedTheme) ? savedTheme : "light";
    setThemeKey(initial);
    applyThemeToDocument(initial);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    applyThemeToDocument(themeKey);
    window.localStorage.setItem(THEME_STORAGE_KEY, themeKey);
  }, [themeKey, themeReady]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY && isThemeKey(event.newValue)) {
        setThemeKey(event.newValue);
        applyThemeToDocument(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const selectTheme = useCallback((key: ThemeKey) => {
    setThemeKey(key);
    applyThemeToDocument(key);
    window.localStorage.setItem(THEME_STORAGE_KEY, key);
  }, []);

  return (
    <ThemeContext.Provider value={{ themeKey, themeReady, selectTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
