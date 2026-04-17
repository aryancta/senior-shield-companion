"use client";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { HistoryItem } from "@/types";
import { formatRelative } from "@/lib/utils";

interface Props {
  item: HistoryItem | null;
  onClose: () => void;
}

export function HistoryDetailDrawer({ item, onClose }: Props) {
  return (
    <Sheet open={!!item} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full max-w-xl overflow-y-auto">
        {item && (
          <>
            <SheetHeader>
              <Badge variant="outline">
                {item.type === "scam_check" ? "Scam Check" : "Tutor Session"}
              </Badge>
              <SheetTitle className="mt-2">{item.title}</SheetTitle>
              <SheetDescription>Saved {formatRelative(item.createdAt)}</SheetDescription>
            </SheetHeader>
            <ScrollArea className="mt-6 h-[calc(100vh-180px)] pr-2">
              {item.type === "scam_check" && (
                <ScamCheckDetail payload={item.payload} />
              )}
              {item.type === "tutor_session" && (
                <TutorSessionDetail payload={item.payload} />
              )}
            </ScrollArea>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function ScamCheckDetail({ payload }: { payload: any }) {
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase text-muted-foreground">Original message</p>
        <p className="mt-2 whitespace-pre-wrap rounded-2xl border bg-muted p-4 text-base">
          {payload.message ?? "(not stored)"}
        </p>
      </div>
      <div>
        <p className="text-sm font-semibold uppercase text-muted-foreground">Risk</p>
        <p className="mt-1 text-2xl font-bold">
          {payload.riskLevel?.replace("_", " ")} — {payload.riskScore}/100
        </p>
        <p className="mt-1 text-base text-muted-foreground">{payload.summary}</p>
      </div>
      {Array.isArray(payload.redFlags) && payload.redFlags.length > 0 && (
        <div>
          <p className="text-sm font-semibold uppercase text-muted-foreground">Warning signs</p>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-base">
            {payload.redFlags.map((f: string, i: number) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}
      {payload.recommendedAction && (
        <div>
          <p className="text-sm font-semibold uppercase text-muted-foreground">Recommended action</p>
          <p className="mt-2 text-base">{payload.recommendedAction}</p>
        </div>
      )}
    </div>
  );
}

function TutorSessionDetail({ payload }: { payload: any }) {
  const turns = Array.isArray(payload.turns) ? payload.turns : [];
  return (
    <div className="space-y-4">
      {turns.length === 0 && <p className="text-base text-muted-foreground">No conversation stored.</p>}
      {turns.map((t: any, i: number) => (
        <div key={i} className="rounded-2xl border bg-card p-4">
          <p className="text-sm font-semibold uppercase text-muted-foreground">{t.role}</p>
          <p className="mt-1 whitespace-pre-wrap text-base">{t.content}</p>
          {Array.isArray(t.steps) && t.steps.length > 0 && (
            <ol className="mt-2 list-decimal space-y-1 pl-6 text-base">
              {t.steps.map((s: string, j: number) => (
                <li key={j}>{s}</li>
              ))}
            </ol>
          )}
        </div>
      ))}
    </div>
  );
}
