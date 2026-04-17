"use client";

import * as React from "react";
import { ArrowRight, Pause, Play, RotateCcw, ShieldAlert, Sparkles, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScamResultCard } from "@/components/scam-checker/scam-result-card";
import { useVoice } from "@/hooks/use-voice";
import type { ScamAnalysisResult } from "@/types";
import { cn } from "@/lib/utils";

const SCRIPT = [
  {
    title: "1. A scary message arrives",
    body: "Imagine getting this text. It looks official, mentions your taxes, and threatens arrest in 24 hours.",
    highlight: "message",
  },
  {
    title: "2. We pause and check",
    body: "Instead of clicking or calling, we paste the message into SeniorShield Companion and tap Check Message.",
    highlight: "button",
  },
  {
    title: "3. The risk is explained calmly",
    body: "The app shows a clear risk score, color-coded label, and a short explanation in plain English.",
    highlight: "score",
  },
  {
    title: "4. The warning signs are listed",
    body: "Each suspicious thing is broken into a single sentence so we can see why it is risky.",
    highlight: "flags",
  },
  {
    title: "5. You learn what to do next",
    body: "We get a safe next step: do not reply, do not click, ask family if you feel unsure.",
    highlight: "action",
  },
];

interface Props {
  message: string;
  result: ScamAnalysisResult;
}

export function DemoWalkthrough({ message, result }: Props) {
  const [step, setStep] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const { speakText, stopSpeak, supportsSpeech } = useVoice();
  const total = SCRIPT.length;

  React.useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      if (step >= total - 1) setPlaying(false);
      else setStep((s) => s + 1);
    }, 4500);
    return () => clearTimeout(id);
  }, [playing, step, total]);

  React.useEffect(() => {
    if (playing && supportsSpeech) speakText(`${SCRIPT[step].title}. ${SCRIPT[step].body}`);
    return () => {
      if (!playing) stopSpeak();
    };
  }, [playing, step, speakText, stopSpeak, supportsSpeech]);

  const current = SCRIPT[step];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Card className="self-start">
        <CardHeader>
          <Badge variant="secondary" className="w-fit gap-1 text-base">
            <Sparkles className="h-4 w-4" /> Guided Demo
          </Badge>
          <CardTitle className="mt-2">{current.title}</CardTitle>
          <CardDescription className="text-lg">{current.body}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={((step + 1) / total) * 100} className="h-3" />
          <p className="text-sm text-muted-foreground">
            Step {step + 1} of {total}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={playing ? "destructive" : "default"}
              size="lg"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              {playing ? "Pause auto-play" : "Auto-play demo"}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setStep((s) => Math.min(total - 1, s + 1))}
              disabled={step >= total - 1}
            >
              Next step <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => {
                setStep(0);
                setPlaying(false);
              }}
            >
              <RotateCcw className="h-5 w-5" /> Restart
            </Button>
            {supportsSpeech && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => speakText(`${current.title}. ${current.body}`)}
              >
                <Volume2 className="h-5 w-5" /> Read step
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <Card
          className={cn(
            "transition",
            current.highlight === "message" && "demo-highlight",
          )}
        >
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-destructive" aria-hidden />
              <CardTitle className="text-xl">The suspicious message</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap rounded-2xl bg-muted p-4 text-base">{message}</p>
          </CardContent>
        </Card>

        <div
          className={cn(
            "transition",
            current.highlight === "score" && "demo-highlight",
            current.highlight === "flags" && "demo-highlight",
            current.highlight === "action" && "demo-highlight",
          )}
        >
          <ScamResultCard result={result} />
        </div>
      </div>
    </div>
  );
}
