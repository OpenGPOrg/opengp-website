"use client";

import { useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "opengp-theme:v1";
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    listener();
  }
}

export function getClientTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  const root = document.documentElement;
  if (root.getAttribute("data-theme") === "dark" || root.classList.contains("dark")) {
    return "dark";
  }
  return "light";
}

function getServerSnapshot(): ThemeMode {
  return "light";
}

function applyThemeToDom(theme: ThemeMode): void {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "class"],
  });

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemChange = (event: MediaQueryListEvent) => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return;
    } catch {
      // Ignore storage access errors
    }
    applyThemeToDom(event.matches ? "dark" : "light");
    notifyListeners();
  };

  mediaQuery.addEventListener("change", handleSystemChange);
  return () => {
    listeners.delete(callback);
    observer.disconnect();
    mediaQuery.removeEventListener("change", handleSystemChange);
  };
}

export function useTheme(): ThemeMode {
  return useSyncExternalStore(subscribe, getClientTheme, getServerSnapshot);
}

export function toggleDocumentTheme(): ThemeMode {
  const current = getClientTheme();
  const next: ThemeMode = current === "dark" ? "light" : "dark";
  applyThemeToDom(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors in private browsing
  }
  notifyListeners();
  return next;
}
