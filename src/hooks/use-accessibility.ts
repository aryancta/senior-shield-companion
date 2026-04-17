"use client";

import * as React from "react";
import { create } from "zustand";
import { ACCESSIBILITY_DEFAULTS, type AccessibilityPrefs } from "@/lib/constants";
import { loadAccessibility, saveAccessibility } from "@/lib/storage";

interface AccessibilityState extends AccessibilityPrefs {
  hydrated: boolean;
  set: (patch: Partial<AccessibilityPrefs>) => void;
  reset: () => void;
  hydrate: () => void;
}

export const useAccessibilityStore = create<AccessibilityState>((set, get) => ({
  ...ACCESSIBILITY_DEFAULTS,
  hydrated: false,
  set: (patch) => {
    const next = { ...get(), ...patch } as AccessibilityState;
    set(patch);
    const { hydrated, set: _set, reset: _reset, hydrate: _hydrate, ...prefs } = next;
    saveAccessibility(prefs);
    applyAccessibility(prefs);
    void fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prefs),
    }).catch(() => {});
  },
  reset: () => {
    set({ ...ACCESSIBILITY_DEFAULTS });
    saveAccessibility(ACCESSIBILITY_DEFAULTS);
    applyAccessibility(ACCESSIBILITY_DEFAULTS);
  },
  hydrate: () => {
    const prefs = loadAccessibility();
    set({ ...prefs, hydrated: true });
    applyAccessibility(prefs);
  },
}));

function applyAccessibility(prefs: AccessibilityPrefs) {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  ["text-size-small", "text-size-medium", "text-size-large", "text-size-extra_large"].forEach((c) =>
    html.classList.remove(c),
  );
  html.classList.add(`text-size-${prefs.textSize}`);
  html.classList.toggle("high-contrast", prefs.highContrast);
  html.classList.toggle("reduced-motion", prefs.reducedMotion);
}

export function useAccessibility() {
  const store = useAccessibilityStore();
  React.useEffect(() => {
    if (!store.hydrated) store.hydrate();
  }, [store]);
  return store;
}
