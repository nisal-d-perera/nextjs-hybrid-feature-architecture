"use client";

import { useSyncExternalStore } from "react";
import { readLocal, writeLocal } from "@/lib/storage/local-storage";

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("local-preference", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("local-preference", listener);
  };
}

export function useLocalStorage(key: string, initial: string) {
  const value = useSyncExternalStore(
    subscribe,
    () => readLocal(key) ?? initial,
    () => initial,
  );
  function update(next: string) {
    writeLocal(key, next);
    window.dispatchEvent(new Event("local-preference"));
  }
  return [value, update] as const;
}
