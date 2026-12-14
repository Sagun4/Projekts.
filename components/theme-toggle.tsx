"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

const emptySubscribe = () => () => {};
const getMountedSnapshot = () => true;
const getMountedServerSnapshot = () => false;

/**
 * Clean editorial pill theme switcher with zero hydration mismatch.
 */
export default function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerSnapshot
  );
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    getMountedSnapshot,
    getMountedServerSnapshot
  );

  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    const nextDark = !html.classList.contains("dark");
    if (nextDark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, []);

  if (!isMounted) {
    return (
      <div
        className="h-9 w-16 rounded-full border border-border bg-muted/60"
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="relative inline-flex h-9 w-16 items-center justify-between rounded-full border border-border bg-surface-elevated p-1 transition-colors hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
    >
      <span
        className={cn(
          "relative z-10 flex size-7 items-center justify-center rounded-full transition-colors",
          !isDark ? "text-amber-600" : "text-muted-foreground/70"
        )}
      >
        <Sun className="size-3.5" />
      </span>
      <span
        className={cn(
          "relative z-10 flex size-7 items-center justify-center rounded-full transition-colors",
          isDark ? "text-indigo-300" : "text-muted-foreground/70"
        )}
      >
        <Moon className="size-3.5" />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 left-1 size-7 rounded-full bg-card border border-border/80 shadow-xs transition-transform duration-200",
          isDark ? "translate-x-7" : "translate-x-0"
        )}
      />
    </button>
  );
}
