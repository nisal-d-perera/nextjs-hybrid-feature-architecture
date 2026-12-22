"use client";

import { Moon, Sun } from "lucide-react";
import { useAppStore } from "@/store/app.store";

export function ThemeToggle() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const Icon = theme === "light" ? Moon : Sun;
  return (
    <button
      className="icon-button"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label={theme === "light" ? "Use dark theme" : "Use light theme"}
    >
      <Icon size={19} />
    </button>
  );
}
