"use client";

import { useEffect, type ReactNode } from "react";
import { useAppStore } from "@/store/app.store";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useAppStore((state) => state.theme);
  const restoreTheme = useAppStore((state) => state.restoreTheme);
  useEffect(() => restoreTheme(), [restoreTheme]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return children;
}
