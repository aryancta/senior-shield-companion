"use client";

import * as React from "react";
import {
  deleteLocalHistoryItem,
  loadLocalHistory,
  saveLocalHistoryItem,
} from "@/lib/storage";
import type { HistoryItem } from "@/types";

export function useLocalHistory() {
  const [items, setItems] = React.useState<HistoryItem[]>([]);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    setItems(loadLocalHistory());
    setLoaded(true);
  }, []);

  const refresh = React.useCallback(() => {
    setItems(loadLocalHistory());
  }, []);

  const save = React.useCallback(
    (item: Omit<HistoryItem, "id" | "createdAt">) => {
      const fullItem: HistoryItem = {
        ...item,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      saveLocalHistoryItem(fullItem);
      setItems((prev) => [fullItem, ...prev]);
      void fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: fullItem.type,
          title: fullItem.title,
          payload: { preview: fullItem.preview, ...fullItem.payload },
        }),
      }).catch(() => {});
      return fullItem;
    },
    [],
  );

  const remove = React.useCallback((id: string) => {
    deleteLocalHistoryItem(id);
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  return { items, loaded, save, remove, refresh };
}
