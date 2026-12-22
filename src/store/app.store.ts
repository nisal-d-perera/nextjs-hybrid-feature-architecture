"use client";

import { createContext, useContext } from "react";
import { createStore, useStore } from "zustand";
import { createSidebarSlice } from "./sidebar.store";
import { createThemeSlice } from "./theme.store";

type AppState = ReturnType<typeof createThemeSlice> & ReturnType<typeof createSidebarSlice>;

export function createAppStore() {
  return createStore<AppState>((set) => ({
    ...createThemeSlice(set),
    ...createSidebarSlice(set),
  }));
}

export const AppStoreContext = createContext<ReturnType<typeof createAppStore> | null>(null);

export function useAppStore<T>(select: (state: AppState) => T) {
  const store = useContext(AppStoreContext);
  if (!store) throw new Error("useAppStore requires AppProvider.");
  return useStore(store, select);
}
