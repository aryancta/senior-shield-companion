"use client";

import * as React from "react";
import { Loader2, Mic, Send, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useVoice } from "@/hooks/use-voice";

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export function TutorInput({ value, onChange, onSubmit, loading }: Props) {
  const { listening, start, stop, supportsRecognition } = useVoice();

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim()) onSubmit();
    }
  };

  return (
    <div className="rounded-2xl border-2 border-border bg-card p-4 shadow-sm">
      <label htmlFor="tutor-input" className="sr-only">
        Ask a question
      </label>
      <Textarea
        id="tutor-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder="Type your question here. For example: How do I update my iPhone?"
        className="min-h-[120px] border-0 p-0 text-lg shadow-none focus-visible:ring-0"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {supportsRecognition && (
            <Button
              variant={listening ? "destructive" : "outline"}
              size="lg"
              onClick={() => {
                if (listening) stop();
                else start((text) => onChange((value ? value + " " : "") + text));
              }}
              aria-pressed={listening}
            >
              {listening ? <Square className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              {listening ? "Stop" : "Speak"}
            </Button>
          )}
          {listening && (
            <span className="relative inline-flex h-3 w-3" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-destructive opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-destructive" />
            </span>
          )}
        </div>
        <Button size="lg" onClick={onSubmit} disabled={loading || !value.trim()}>
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          Send question
        </Button>
      </div>
    </div>
  );
}
