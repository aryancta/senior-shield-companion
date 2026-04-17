"use client";

import { Camera, GraduationCap, Sparkles, Video, Phone, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PracticeScenario } from "@/types";

const ICONS: Record<string, any> = {
  video_call: Video,
  photo_sharing: Camera,
  scam_awareness: ShieldCheck,
  ai_basics: Sparkles,
  phone: Phone,
  default: GraduationCap,
};

interface Props {
  scenarios: PracticeScenario[];
  onStart: (scenario: PracticeScenario) => void;
}

export function ScenarioGrid({ scenarios, onStart }: Props) {
  if (!scenarios.length) {
    return (
      <Card className="p-8 text-center">
        <p className="text-lg text-muted-foreground">No scenarios match that filter yet.</p>
      </Card>
    );
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {scenarios.map((s) => {
        const Icon = ICONS[s.category] ?? ICONS.default;
        return (
          <Card key={s.id} className="flex h-full flex-col">
            <CardHeader>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Icon className="h-7 w-7" aria-hidden />
              </div>
              <CardTitle className="mt-3">{s.title}</CardTitle>
              <CardDescription className="text-base">{s.description}</CardDescription>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="outline">{s.category.replace("_", " ")}</Badge>
                <Badge variant="secondary">{s.difficulty} difficulty</Badge>
                <Badge variant="outline">{s.steps.length} steps</Badge>
              </div>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full" onClick={() => onStart(s)}>
                Start practicing
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
