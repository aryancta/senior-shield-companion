"use client";

import * as React from "react";
import { ScamInputForm } from "@/components/scam-checker/scam-input-form";
import { ScamResultCard } from "@/components/scam-checker/scam-result-card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ShieldCheck, Info } from "lucide-react";
import type { ScamAnalysisResult } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { useLocalHistory } from "@/hooks/use-local-history";

export default function ScamCheckerPage() {
  const [message, setMessage] = React.useState("");
  const [result, setResult] = React.useState<ScamAnalysisResult | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [saved, setSaved] = React.useState(false);
  const { toast } = useToast();
  const { save } = useLocalHistory();

  const onAnalyze = async () => {
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/analyze-scam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sourceType: "text" }),
      });
      if (!res.ok) throw new Error("Could not check that message right now.");
      const data = (await res.json()) as ScamAnalysisResult;
      setResult(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const onSave = () => {
    if (!result) return;
    save({
      type: "scam_check",
      title: result.summary.slice(0, 80),
      preview: `${result.riskLevel.replace("_", " ")} (${result.riskScore}/100)`,
      payload: { ...result, message },
    });
    setSaved(true);
    toast({ title: "Saved", description: "Result saved to your history." });
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <ShieldCheck className="h-5 w-5" /> Scam Message Checker
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">
          Is this message safe?
        </h1>
        <p className="text-lg text-muted-foreground">
          Paste any suspicious text or email. We will explain the warning signs in plain English
          and suggest a safe next step.
        </p>
      </header>

      <ScamInputForm value={message} onChange={setMessage} loading={loading} onAnalyze={onAnalyze} />

      {error && (
        <Alert variant="destructive">
          <Info className="h-5 w-5" />
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && <ScamResultCard result={result} onSave={onSave} saved={saved} />}

      {!result && !error && (
        <Alert variant="info">
          <Info className="h-5 w-5" />
          <AlertTitle>Tip</AlertTitle>
          <AlertDescription>
            When in doubt, stop. Real banks, the IRS, Medicare, and Amazon will not pressure you
            to act in minutes.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
