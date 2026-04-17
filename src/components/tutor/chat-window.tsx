"use client";

import * as React from "react";
import { Bot, ShieldCheck, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnswerTools } from "@/components/tutor/answer-tools";
import { cn } from "@/lib/utils";
import type { TutorResponse } from "@/types";

export interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  steps?: string[];
  safetyNote?: string;
}

interface Props {
  turns: ChatTurn[];
  onSimplify: (turn: ChatTurn) => void;
  loading?: boolean;
}

export function ChatWindow({ turns, onSimplify, loading }: Props) {
  const endRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns.length, loading]);

  if (!turns.length) {
    return (
      <Card className="flex min-h-[260px] flex-col items-center justify-center gap-3 border-dashed p-8 text-center">
        <Bot className="h-10 w-10 text-primary" aria-hidden />
        <p className="text-lg font-semibold">Ask a question to start.</p>
        <p className="text-base text-muted-foreground">
          You can speak or type. Examples: "How do I join a Zoom call?" or "What is ChatGPT?"
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      {turns.map((t) => (
        <article
          key={t.id}
          className={cn(
            "flex gap-3",
            t.role === "user" ? "flex-row-reverse text-right" : "flex-row text-left",
          )}
        >
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
              t.role === "user"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground",
            )}
            aria-hidden
          >
            {t.role === "user" ? <User className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
          </div>
          <Card
            className={cn(
              "max-w-[88%] p-5",
              t.role === "user" ? "bg-primary text-primary-foreground" : "bg-card",
            )}
          >
            <p className="whitespace-pre-wrap text-lg leading-relaxed">{t.content}</p>
            {t.steps && t.steps.length > 0 && (
              <ol className="mt-3 list-decimal space-y-2 pl-6 text-base">
                {t.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            )}
            {t.safetyNote && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border-2 border-warning/40 bg-warning/10 p-3 text-base">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden />
                <p>{t.safetyNote}</p>
              </div>
            )}
            {t.role === "assistant" && (
              <AnswerTools
                text={`${t.content}. ${t.steps?.join(". ") ?? ""}`}
                onSimplify={() => onSimplify(t)}
              />
            )}
          </Card>
        </article>
      ))}
      {loading && (
        <div className="flex gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <Bot className="h-6 w-6" />
          </div>
          <Card className="px-5 py-4">
            <p className="text-base text-muted-foreground">Thinking calmly...</p>
          </Card>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}

export function buildAssistantTurn(response: TutorResponse): ChatTurn {
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    content: response.answer,
    steps: response.steps,
    safetyNote: response.safetyNote,
  };
}
