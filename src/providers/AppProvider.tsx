"use client";

import { useState, type ReactNode } from "react";
import { AppStoreContext, createAppStore } from "@/store/app.store";
import { AuthProvider } from "./AuthProvider";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";

export function AppProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createAppStore);
  return (
    <AppStoreContext.Provider value={store}>
      <ThemeProvider>
        <AuthProvider>
          <QueryProvider>{children}</QueryProvider>
        </AuthProvider>
      </ThemeProvider>
    </AppStoreContext.Provider>
  );
}
