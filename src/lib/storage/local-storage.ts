const preferences = new Map<string, string>();

export function readLocal(key: string) {
  if (preferences.has(key)) return preferences.get(key);
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeLocal(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    preferences.delete(key);
  } catch {
    preferences.set(key, value);
  }
}
