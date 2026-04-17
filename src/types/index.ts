export type RiskLevel = "safe" | "caution" | "likely_scam";
export type SourceType = "text" | "email" | "screenshot";
export type TutorMode = "plain" | "step_by_step" | "simplified";
export type HistoryType = "scam_check" | "tutor_session";

export interface ScamAnalysisResult {
  id?: string;
  message?: string;
  sourceType?: SourceType;
  riskScore: number;
  riskLevel: RiskLevel;
  summary: string;
  redFlags: string[];
  recommendedAction: string;
  safeReply?: string;
  confidence: number;
  rawModelOutput?: string;
  createdAt?: string;
}

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
}

export interface TutorResponse {
  answer: string;
  steps: string[];
  safetyNote: string;
  followUpQuestions: string[];
  audioText?: string;
}

export interface PracticeScenario {
  id: string;
  title: string;
  category: string;
  description: string;
  steps: string[];
  encouragement: string;
  difficulty: "easy" | "medium";
}

export interface SafetyTip {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  keyTakeaways: string[];
}

export interface AccessibilitySettings {
  textSize: "small" | "medium" | "large" | "extra_large";
  highContrast: boolean;
  voiceEnabled: boolean;
  reducedMotion: boolean;
}

export interface HistoryItem {
  id: string;
  type: HistoryType;
  title: string;
  preview: string;
  payload: any;
  createdAt: string;
}
