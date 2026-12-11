import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const storageKey = "week3.theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const listeners = new Set<() => void>();

function getPreference(): Theme | undefined {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // The current tab can still switch themes without browser storage.
  }
}

let preference = getPreference();

function getTheme(): Theme {
  return preference ?? (systemTheme.matches ? "dark" : "light");
}

function updateDocument() {
  document.documentElement.dataset.theme = getTheme();
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setTheme(theme: Theme) {
  preference = theme;
  updateDocument();
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // Keep the choice in memory when browser storage is disabled.
  }
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getTheme);
}

systemTheme.addEventListener("change", () => {
  if (!preference) updateDocument();
});

window.addEventListener("storage", (event) => {
  if (
    event.storageArea !== localStorage ||
    (event.key !== storageKey && event.key !== null)
  )
    return;
  preference = getPreference();
  updateDocument();
});

updateDocument();
