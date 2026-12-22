"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type DemoProfile = { name: string; chooseProfile: (name: string) => void };
const ProfileContext = createContext<DemoProfile | null>(null);

// This display preference grants no access. Replace it with a verified session in a real app.
export function AuthProvider({ children }: { children: ReactNode }) {
  const [name, chooseProfile] = useLocalStorage("strata.demo.profile", "Demo user");
  return (
    <ProfileContext.Provider value={{ name, chooseProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const profile = useContext(ProfileContext);
  if (!profile) throw new Error("useProfile requires AuthProvider.");
  return profile;
}
