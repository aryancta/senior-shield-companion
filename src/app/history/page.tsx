"use client";

import * as React from "react";
import { History, RotateCcw } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { HistoryList } from "@/components/history/history-list";
import { HistoryDetailDrawer } from "@/components/history/history-detail-drawer";
import { useLocalHistory } from "@/hooks/use-local-history";
import type { HistoryItem } from "@/types";

export default function HistoryPage() {
  const { items, loaded, remove, refresh } = useLocalHistory();
  const [filter, setFilter] = React.useState<"all" | "scam_check" | "tutor_session">("all");
  const [active, setActive] = React.useState<HistoryItem | null>(null);

  const filtered = items.filter((i) => filter === "all" || i.type === filter);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <History className="h-5 w-5" /> Saved Checks &amp; Sessions
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">Your private history</h1>
        <p className="text-lg text-muted-foreground">
          Review or delete the scam checks and tutor questions you saved. Helpful for senior center
          staff and family helpers.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="scam_check">Scam checks</TabsTrigger>
            <TabsTrigger value="tutor_session">Tutor sessions</TabsTrigger>
          </TabsList>
        </Tabs>
        <Button variant="outline" size="sm" onClick={refresh}>
          <RotateCcw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      {loaded ? (
        <HistoryList items={filtered} onSelect={setActive} onDelete={remove} />
      ) : (
        <p className="text-lg text-muted-foreground">Loading your saved items...</p>
      )}

      <HistoryDetailDrawer item={active} onClose={() => setActive(null)} />
    </div>
  );
}
