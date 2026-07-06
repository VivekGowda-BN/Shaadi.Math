import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../lib/theme";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      onClick={toggle}
      data-testid="theme-toggle"
      aria-label="Toggle theme"
      className="border-2 border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 w-10 h-10 grid place-items-center brutal-hover"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#FACC15]" strokeWidth={2} />
      ) : (
        <Moon className="w-4 h-4 text-zinc-900" strokeWidth={2} />
      )}
    </button>
  );
}
