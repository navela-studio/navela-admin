"use client";

import { useSyncExternalStore } from "react";

export type Palette = "navela" | "neutral";

const EVENT = "navela-palette";
const KEY = "navela-palette";

export function readPalette(): Palette {
  if (typeof window === "undefined") return "navela";
  return window.localStorage.getItem(KEY) === "neutral" ? "neutral" : "navela";
}

export function writePalette(palette: Palette) {
  window.localStorage.setItem(KEY, palette);
  document.documentElement.dataset.palette = palette === "neutral" ? "neutral" : "";
  window.dispatchEvent(new Event(EVENT));
}

export function usePalette() {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener(EVENT, onChange);
      return () => window.removeEventListener(EVENT, onChange);
    },
    readPalette,
    () => "navela" as const,
  );
}
