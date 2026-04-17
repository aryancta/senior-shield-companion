"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, PartyPopper, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import type { PracticeScenario } from "@/types";
import { useVoice } from "@/hooks/use-voice";

interface Props {
  scenario: PracticeScenario | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScenarioWizard({ scenario, open, onOpenChange }: Props) {
  const [stepIndex, setStepIndex] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const { speakText, stopSpeak, supportsSpeech } = useVoice();

  React.useEffect(() => {
    if (open) {
      setStepIndex(0);
      setDone(false);
    } else {
      stopSpeak();
    }
  }, [open, scenario?.id, stopSpeak]);

  if (!scenario) return null;
  const total = scenario.steps.length;
  const isLast = stepIndex === total - 1;
  const progress = done ? 100 : Math.round(((stepIndex + 1) / total) * 100);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{scenario.title}</DialogTitle>
          <DialogDescription className="text-base">{scenario.description}</DialogDescription>
        </DialogHeader>

        {!done ? (
          <div className="space-y-6" aria-live="polite">
            <Progress value={progress} className="h-3" />
            <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Step {stepIndex + 1} of {total}
            </p>
            <p className="text-2xl font-semibold leading-relaxed">{scenario.steps[stepIndex]}</p>

            {supportsSpeech && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => speakText(scenario.steps[stepIndex])}
              >
                <Volume2 className="h-4 w-4" /> Read this step aloud
              </Button>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
                disabled={stepIndex === 0}
              >
                <ArrowLeft className="h-5 w-5" /> Back
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  if (isLast) setDone(true);
                  else setStepIndex((s) => s + 1);
                }}
              >
                {isLast ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" /> I'm done
                  </>
                ) : (
                  <>
                    Next <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5 rounded-2xl border-2 border-success/40 bg-success/10 p-6 text-center">
            <PartyPopper className="mx-auto h-12 w-12 text-success" aria-hidden />
            <h3 className="text-2xl font-bold">Wonderful work!</h3>
            <p className="text-lg">{scenario.encouragement}</p>
            <div className="flex justify-center gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setDone(false);
                  setStepIndex(0);
                }}
              >
                Practice again
              </Button>
              <Button size="lg" onClick={() => onOpenChange(false)}>
                Finish
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
