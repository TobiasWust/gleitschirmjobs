"use client";

import { HiMiniMoon, HiMiniSun } from "react-icons/hi2";
import { storeTheme, type Theme } from "@/lib/theme";

function currentTheme(): Theme {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "myDark" || explicit === "myLight") return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "myDark" : "myLight";
}

/** Beide Icons werden gerendert, CSS zeigt das passende: so gibt es keinen Hydration-Unterschied */
export default function ThemeToggle() {
  return (
    <button
      type="button"
      className="btn btn-ghost btn-circle"
      aria-label="Hell/Dunkel umschalten"
      title="Hell/Dunkel umschalten"
      onClick={() => storeTheme(currentTheme() === "myDark" ? "myLight" : "myDark")}
    >
      <HiMiniSun aria-hidden className="hidden size-5 dark:block" />
      <HiMiniMoon aria-hidden className="size-5 dark:hidden" />
    </button>
  );
}
