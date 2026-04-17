import type { ScamAnalysisResult, RiskLevel, SourceType } from "@/types";

interface Heuristic {
  pattern: RegExp;
  weight: number;
  flag: string;
}

const HEURISTICS: Heuristic[] = [
  { pattern: /\burgent\b|act now|immediately|right away|final notice/i, weight: 18, flag: "Uses urgent or threatening language to pressure you." },
  { pattern: /gift\s*cards?|google\s*play\s*card|itunes/i, weight: 28, flag: "Asks for gift cards as payment, which real agencies never do." },
  { pattern: /wire\s*transfer|zelle|venmo|crypto|bitcoin|cash\s*app/i, weight: 18, flag: "Requests payment by wire, Zelle, or cryptocurrency." },
  { pattern: /irs|internal revenue|medicare|social\s*security|ssa/i, weight: 14, flag: "Pretends to be a government agency like the IRS or Medicare." },
  { pattern: /arrest|warrant|jail|lawsuit|prosecut/i, weight: 22, flag: "Threatens arrest or legal trouble to scare you." },
  { pattern: /password|verification\s*code|one[-\s]*time\s*code|otp|pin/i, weight: 22, flag: "Asks you to share a password or verification code." },
  { pattern: /click\s+here|http:\/\/|https:\/\/[a-z0-9-]+\.(tk|ml|cf|gq|xyz|top|click|click\s)/i, weight: 18, flag: "Includes a suspicious or unusual web link." },
  { pattern: /\$\d{2,}|\d+\s*dollars/i, weight: 6, flag: "Mentions a specific dollar amount you did not expect." },
  { pattern: /(grandm|grandp)a|grandchild|don'?t\s+tell/i, weight: 22, flag: "Pretends to be a relative in trouble and asks for secrecy." },
  { pattern: /win(ner)?|free\s+(cruise|prize|gift|vacation)|claim\s+your/i, weight: 16, flag: "Promises a prize you never entered to win." },
  { pattern: /verify\s+your\s+(account|identity|bank|ssn)/i, weight: 16, flag: "Asks you to verify private information." },
  { pattern: /reactivat|suspend(ed)?\s+account|unusual\s+activity/i, weight: 12, flag: "Claims your account is suspended and demands quick action." },
  { pattern: /bank\s+routing|account\s+number|ssn|social\s+security\s+number/i, weight: 22, flag: "Requests your bank or Social Security details." },
  { pattern: /please\s+do\s+not\s+(reply|tell|share)/i, weight: 10, flag: "Tells you to keep the message a secret." },
];

export function analyzeScamHeuristic(message: string, sourceType: SourceType = "text"): ScamAnalysisResult {
  const trimmed = message.trim();
  if (!trimmed) {
    return {
      riskScore: 0,
      riskLevel: "safe",
      summary: "There is no message to analyze yet. Paste or type the message you received to begin.",
      redFlags: [],
      recommendedAction: "Add the suspicious message above and press Check Message.",
      confidence: 0,
      sourceType,
      message: trimmed,
    };
  }

  const matched = new Set<string>();
  let score = 0;

  for (const h of HEURISTICS) {
    if (h.pattern.test(trimmed)) {
      matched.add(h.flag);
      score += h.weight;
    }
  }

  // Length penalty: very short messages with strong red flags are still risky.
  if (trimmed.length > 600) score += 4;

  score = Math.max(0, Math.min(100, Math.round(score)));

  const riskLevel: RiskLevel = score >= 60 ? "likely_scam" : score >= 30 ? "caution" : "safe";

  const redFlags = Array.from(matched);
  const summary = buildSummary(score, riskLevel, redFlags.length);
  const recommendedAction = buildRecommendation(riskLevel);
  const safeReply = riskLevel === "safe" ? undefined : buildSafeReply();

  // Confidence: more matched heuristics = higher confidence; floor at 0.4 for any analysis.
  const confidence = Math.min(0.97, 0.4 + redFlags.length * 0.08 + Math.min(trimmed.length, 400) / 4000);

  return {
    riskScore: score,
    riskLevel,
    summary,
    redFlags,
    recommendedAction,
    safeReply,
    confidence: Number(confidence.toFixed(2)),
    sourceType,
    message: trimmed,
  };
}

function buildSummary(score: number, level: RiskLevel, redFlagCount: number) {
  if (level === "likely_scam") {
    return `This message has ${redFlagCount} clear warning sign${redFlagCount === 1 ? "" : "s"} of a scam. Please do not respond, click any links, or share any information.`;
  }
  if (level === "caution") {
    return `This message has ${redFlagCount} thing${redFlagCount === 1 ? "" : "s"} that look concerning. Treat it carefully and double-check before doing anything.`;
  }
  return "This message does not show common scam warning signs. It still helps to confirm with the sender directly if you are unsure.";
}

function buildRecommendation(level: RiskLevel) {
  if (level === "likely_scam") {
    return "Do NOT reply or click any links. Delete the message. If you feel unsure, ask a trusted family member or call your senior center for help.";
  }
  if (level === "caution") {
    return "Pause before reacting. Do not share personal information. Verify by calling the company directly using the number on your card or bill.";
  }
  return "Looks okay. If anything still feels off, it is fine to confirm with the person or company using a phone number you already trust.";
}

function buildSafeReply() {
  return "I will not share information by text. If this is real, please contact me through a phone number I already know.";
}
