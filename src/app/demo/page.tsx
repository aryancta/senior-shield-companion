import { PlayCircle } from "lucide-react";
import { DemoWalkthrough } from "@/components/demo/demo-walkthrough";
import { analyzeScamHeuristic } from "@/lib/scam-analysis";
import fs from "node:fs/promises";
import path from "node:path";

async function loadDemoMessage() {
  try {
    const file = await fs.readFile(
      path.join(process.cwd(), "public", "demo-scam-message.txt"),
      "utf8",
    );
    return file.trim();
  } catch {
    return "URGENT: This is the IRS. Pay $899 in gift cards within 24 hours or you will be arrested. Click https://irs-secure.tk to pay. Do not tell anyone.";
  }
}

export default async function DemoPage() {
  const message = await loadDemoMessage();
  const result = analyzeScamHeuristic(message, "text");

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <PlayCircle className="h-5 w-5" /> Guided Demo
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">
          See SeniorShield Companion in two minutes
        </h1>
        <p className="text-lg text-muted-foreground">
          A scripted walkthrough of how the app turns a scary scam message into a calm, clear plan
          of action. Perfect for senior centers, family helpers, and judges.
        </p>
      </header>

      <DemoWalkthrough message={message} result={result} />
    </div>
  );
}
