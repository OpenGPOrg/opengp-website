"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import { toggleDocumentTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const theme = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => toggleDocumentTheme()}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="interactive-surface flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-base)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
    >
      {isDark ? (
        <Sun size={16} weight="regular" aria-hidden="true" />
      ) : (
        <Moon size={16} weight="regular" aria-hidden="true" />
      )}
    </button>
  );
}
