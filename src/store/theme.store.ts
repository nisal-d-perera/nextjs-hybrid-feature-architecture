import { readLocal, writeLocal } from "@/lib/storage/local-storage";

const key = "strata.theme";
type Theme = "light" | "dark";

export function createThemeSlice(set: (value: { theme: Theme }) => void) {
  return {
    theme: "light" as Theme,
    restoreTheme: () => set({ theme: readLocal(key) === "dark" ? "dark" : "light" }),
    setTheme: (theme: Theme) => {
      writeLocal(key, theme);
      set({ theme });
    },
  };
}
