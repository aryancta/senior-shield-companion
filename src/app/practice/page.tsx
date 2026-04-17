"use client";

import * as React from "react";
import { GraduationCap } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScenarioGrid } from "@/components/practice/scenario-grid";
import { ScenarioWizard } from "@/components/practice/scenario-wizard";
import { practiceScenarios as fallbackScenarios } from "@/lib/practice-content";
import type { PracticeScenario } from "@/types";

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "video_call", label: "Video calls" },
  { value: "photo_sharing", label: "Photos" },
  { value: "scam_awareness", label: "Scam awareness" },
  { value: "ai_basics", label: "AI basics" },
];

export default function PracticePage() {
  const [scenarios, setScenarios] = React.useState<PracticeScenario[]>(fallbackScenarios);
  const [activeCategory, setActiveCategory] = React.useState("all");
  const [active, setActive] = React.useState<PracticeScenario | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/practice-scenarios")
      .then((r) => r.json())
      .then((data) => {
        if (data?.scenarios?.length) setScenarios(data.scenarios);
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeCategory === "all"
      ? scenarios
      : scenarios.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <GraduationCap className="h-5 w-5" /> Guided Practice Mode
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">Practice safely. Build confidence.</h1>
        <p className="text-lg text-muted-foreground">
          Pick a scenario to walk through one calm step at a time. Nothing here will affect your real
          accounts.
        </p>
      </header>

      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="flex h-auto flex-wrap gap-1">
          {CATEGORIES.map((c) => (
            <TabsTrigger key={c.value} value={c.value}>
              {c.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <ScenarioGrid
        scenarios={filtered}
        onStart={(s) => {
          setActive(s);
          setOpen(true);
        }}
      />

      <ScenarioWizard scenario={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}
