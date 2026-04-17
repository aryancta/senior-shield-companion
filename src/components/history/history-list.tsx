"use client";

import { Bot, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelative } from "@/lib/utils";
import type { HistoryItem } from "@/types";

interface Props {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string) => void;
}

export function HistoryList({ items, onSelect, onDelete }: Props) {
  if (!items.length) {
    return (
      <Card className="p-8 text-center">
        <p className="text-lg text-muted-foreground">
          You have no saved checks or sessions yet. Save one from the Scam Checker or Tutor pages.
        </p>
      </Card>
    );
  }
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <Card className="flex flex-wrap items-center gap-4 p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              {item.type === "scam_check" ? (
                <ShieldCheck className="h-6 w-6" aria-hidden />
              ) : (
                <Bot className="h-6 w-6" aria-hidden />
              )}
            </span>
            <button
              onClick={() => onSelect(item)}
              className="min-w-0 flex-1 text-left"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">
                  {item.type === "scam_check" ? "Scam Check" : "Tutor Session"}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {formatRelative(item.createdAt)}
                </span>
              </div>
              <p className="truncate text-lg font-semibold">{item.title}</p>
              <p className="truncate text-base text-muted-foreground">{item.preview}</p>
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(item.id)}
              aria-label="Delete history item"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </Card>
        </li>
      ))}
    </ul>
  );
}
