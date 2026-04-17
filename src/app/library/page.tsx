"use client";

import * as React from "react";
import { BookOpen, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TipCategoryTabs } from "@/components/library/tip-category-tabs";
import { TipCard } from "@/components/library/tip-card";
import { safetyTips as fallbackTips } from "@/lib/safety-tips";
import type { SafetyTip } from "@/types";

export default function LibraryPage() {
  const [tips, setTips] = React.useState<SafetyTip[]>(fallbackTips);
  const [category, setCategory] = React.useState("all");
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (search.trim()) params.set("search", search.trim());
    fetch(`/api/safety-tips?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (data?.tips) setTips(data.tips);
      })
      .catch(() => {});
  }, [category, search]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <BookOpen className="h-5 w-5" /> Safety Tips Library
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">Short articles. Big peace of mind.</h1>
        <p className="text-lg text-muted-foreground">
          Plain-language guides on scams, passwords, email, AI, and more. Read or listen at your own
          pace.
        </p>
      </header>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <TipCategoryTabs value={category} onChange={setCategory} />
        <label className="relative w-full max-w-xs">
          <span className="sr-only">Search tips</span>
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            placeholder="Search tips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </label>
      </div>

      {tips.length === 0 ? (
        <p className="text-lg text-muted-foreground">No tips match your search yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {tips.map((tip) => (
            <TipCard key={tip.id} tip={tip} />
          ))}
        </div>
      )}
    </div>
  );
}
