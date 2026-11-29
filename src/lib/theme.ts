"use client";

import { useSyncExternalStore } from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "opengp-theme:v1";

function getClientSnapshot(): ThemeMode {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): ThemeMode {
  return "light";
}

function subscribe(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleSystemChange = (event: MediaQueryListEvent) => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return;
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.dataset.theme = event.matches ? "dark" : "light";
    callback();
  };

  mediaQuery.addEventListener("change", handleSystemChange);
  return () => {
    observer.disconnect();
    mediaQuery.removeEventListener("change", handleSystemChange);
  };
}

export function useTheme(): ThemeMode {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

export function toggleDocumentTheme(): ThemeMode {
  const current = getClientSnapshot();
  const next: ThemeMode = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors in private browsing
  }
  return next;
}
