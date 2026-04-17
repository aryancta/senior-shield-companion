"use client";

import { Sparkles, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoice } from "@/hooks/use-voice";

interface Props {
  text: string;
  onSimplify: () => void;
  simplifying?: boolean;
}

export function AnswerTools({ text, onSimplify, simplifying }: Props) {
  const { speakText, stopSpeak, speaking, supportsSpeech } = useVoice();
  return (
    <div className="flex flex-wrap items-center gap-2 pt-2">
      {supportsSpeech && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => (speaking ? stopSpeak() : speakText(text))}
          aria-pressed={speaking}
        >
          {speaking ? <Square className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {speaking ? "Stop" : "Read aloud"}
        </Button>
      )}
      <Button variant="ghost" size="sm" onClick={onSimplify} disabled={simplifying}>
        <Sparkles className="h-4 w-4" /> {simplifying ? "Simplifying..." : "Make it simpler"}
      </Button>
    </div>
  );
}
