import {
  ACCESSIBILITY_DEFAULTS,
  ACCESSIBILITY_STORAGE_KEY,
  HISTORY_STORAGE_KEY,
  type AccessibilityPrefs,
} from "@/lib/constants";
import type { HistoryItem } from "@/types";

export function loadAccessibility(): AccessibilityPrefs {
  if (typeof window === "undefined") return ACCESSIBILITY_DEFAULTS;
  try {
    const raw = localStorage.getItem(ACCESSIBILITY_STORAGE_KEY);
    if (!raw) return ACCESSIBILITY_DEFAULTS;
    const parsed = JSON.parse(raw);
    return { ...ACCESSIBILITY_DEFAULTS, ...parsed };
  } catch {
    return ACCESSIBILITY_DEFAULTS;
  }
}

export function saveAccessibility(prefs: AccessibilityPrefs) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, JSON.stringify(prefs));
}

export function loadLocalHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as HistoryItem[];
  } catch {
    return [];
  }
}

export function saveLocalHistoryItem(item: HistoryItem) {
  if (typeof window === "undefined") return;
  const items = loadLocalHistory();
  items.unshift(item);
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
}

export function deleteLocalHistoryItem(id: string) {
  if (typeof window === "undefined") return;
  const items = loadLocalHistory().filter((i) => i.id !== id);
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
}
