"use client";

import { ShieldAlert, ShieldCheck, ShieldQuestion, Save, Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { RedFlagList } from "@/components/scam-checker/red-flag-list";
import { RecommendedAction } from "@/components/scam-checker/recommended-action";
import type { ScamAnalysisResult } from "@/types";
import { useVoice } from "@/hooks/use-voice";
import { cn } from "@/lib/utils";

interface Props {
  result: ScamAnalysisResult;
  onSave?: () => void;
  saved?: boolean;
}

const LEVEL_META = {
  safe: {
    label: "Looks Safe",
    badgeVariant: "success" as const,
    icon: ShieldCheck,
    barClass: "[&>div]:bg-success",
    bgClass: "border-success/40 bg-success/10",
  },
  caution: {
    label: "Be Careful",
    badgeVariant: "warning" as const,
    icon: ShieldQuestion,
    barClass: "[&>div]:bg-warning",
    bgClass: "border-warning/40 bg-warning/10",
  },
  likely_scam: {
    label: "Likely Scam",
    badgeVariant: "destructive" as const,
    icon: ShieldAlert,
    barClass: "[&>div]:bg-destructive",
    bgClass: "border-destructive/40 bg-destructive/10",
  },
};

export function ScamResultCard({ result, onSave, saved }: Props) {
  const meta = LEVEL_META[result.riskLevel];
  const Icon = meta.icon;
  const { speakText, stopSpeak, speaking, supportsSpeech } = useVoice();

  const readAloudText = `${meta.label}. Risk score ${result.riskScore} out of 100. ${result.summary}. ${
    result.redFlags.length ? "Warning signs: " + result.redFlags.join(". ") + ". " : ""
  }Recommended action: ${result.recommendedAction}`;

  return (
    <div className="space-y-6">
      <Card className={cn("border-2", meta.bgClass)} aria-live="polite">
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background shadow">
                <Icon className="h-8 w-8" aria-hidden />
              </span>
              <div>
                <Badge variant={meta.badgeVariant} className="text-base">
                  {meta.label}
                </Badge>
                <CardTitle className="mt-2 text-3xl">
                  Risk score: {result.riskScore} / 100
                </CardTitle>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {supportsSpeech && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (speaking ? stopSpeak() : speakText(readAloudText))}
                  aria-pressed={speaking}
                >
                  {speaking ? <Square className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  {speaking ? "Stop" : "Read aloud"}
                </Button>
              )}
              {onSave && (
                <Button variant="secondary" size="lg" onClick={onSave} disabled={saved}>
                  <Save className="h-5 w-5" /> {saved ? "Saved" : "Save result"}
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <Progress value={result.riskScore} className={cn("h-5", meta.barClass)} />
          <p className="text-lg leading-relaxed">{result.summary}</p>
          <p className="text-sm text-muted-foreground">
            Confidence: {Math.round(result.confidence * 100)}%
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What looks suspicious</CardTitle>
        </CardHeader>
        <CardContent>
          <RedFlagList flags={result.redFlags} />
        </CardContent>
      </Card>

      <RecommendedAction action={result.recommendedAction} safeReply={result.safeReply} />
    </div>
  );
}
