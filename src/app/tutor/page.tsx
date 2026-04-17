"use client";

import * as React from "react";
import { Bot, RotateCcw, Save, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ChatWindow, buildAssistantTurn, type ChatTurn } from "@/components/tutor/chat-window";
import { QuestionChips } from "@/components/tutor/question-chips";
import { TutorInput } from "@/components/tutor/tutor-input";
import { SUGGESTED_TUTOR_QUESTIONS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { useLocalHistory } from "@/hooks/use-local-history";
import type { TutorMode, TutorResponse } from "@/types";

export default function TutorPage() {
  const [turns, setTurns] = React.useState<ChatTurn[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();
  const { save } = useLocalHistory();

  const ask = async (question: string, mode: TutorMode = "plain") => {
    if (!question.trim()) return;
    const userTurn: ChatTurn = { id: crypto.randomUUID(), role: "user", content: question };
    setTurns((prev) => [...prev, userTurn]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          conversationHistory: turns.map((t) => ({ role: t.role, content: t.content })),
          mode,
        }),
      });
      if (!res.ok) throw new Error("Tutor is unavailable right now.");
      const data = (await res.json()) as TutorResponse;
      setTurns((prev) => [...prev, buildAssistantTurn(data)]);
    } catch (err) {
      toast({
        title: "Could not get an answer",
        description: (err as Error).message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const onSimplify = async (turn: ChatTurn) => {
    const previousUser = [...turns].reverse().find((t) => t.role === "user");
    if (!previousUser) return;
    await ask(`Please make this simpler: ${turn.content}`, "simplified");
  };

  const reset = () => {
    setTurns([]);
    setInput("");
  };

  const saveSession = () => {
    if (!turns.length) return;
    const lastUser = [...turns].reverse().find((t) => t.role === "user");
    const lastAssistant = [...turns].reverse().find((t) => t.role === "assistant");
    save({
      type: "tutor_session",
      title: lastUser?.content.slice(0, 80) ?? "Tutor session",
      preview: lastAssistant?.content.slice(0, 200) ?? "Saved tutor session",
      payload: { turns },
    });
    toast({ title: "Saved", description: "Tutor session saved to history." });
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <Bot className="h-5 w-5" /> Plain-Language Tech Tutor
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">Ask me anything about your devices</h1>
        <p className="text-lg text-muted-foreground">
          I will answer in short, friendly steps. Speak or type -- whatever feels easier.
        </p>
      </header>

      <Alert variant="info">
        <ShieldCheck className="h-5 w-5" />
        <AlertTitle>Stay safe</AlertTitle>
        <AlertDescription>
          Never share passwords, one-time codes, or your Social Security number with this assistant
          or anyone else.
        </AlertDescription>
      </Alert>

      <QuestionChips questions={SUGGESTED_TUTOR_QUESTIONS} onSelect={(q) => ask(q)} />

      <ChatWindow turns={turns} onSimplify={onSimplify} loading={loading} />

      <TutorInput value={input} onChange={setInput} onSubmit={() => ask(input)} loading={loading} />

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" size="lg" onClick={reset} disabled={!turns.length}>
          <RotateCcw className="h-5 w-5" /> Start a fresh chat
        </Button>
        <Button variant="secondary" size="lg" onClick={saveSession} disabled={!turns.length}>
          <Save className="h-5 w-5" /> Save this session
        </Button>
      </div>
    </div>
  );
}
