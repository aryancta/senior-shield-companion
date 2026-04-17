export type TextSize = "small" | "medium" | "large" | "extra_large";

export interface AccessibilityPrefs {
  textSize: TextSize;
  highContrast: boolean;
  voiceEnabled: boolean;
  reducedMotion: boolean;
}

export const APP_NAME = "SeniorShield Companion";
export const APP_TAGLINE =
  "A calm, voice-friendly helper that explains technology and warns you about scams.";

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/scam-checker", label: "Scam Checker" },
  { href: "/tutor", label: "Tech Tutor" },
  { href: "/practice", label: "Practice" },
  { href: "/library", label: "Safety Tips" },
  { href: "/history", label: "History" },
  { href: "/settings", label: "Settings" },
] as const;

export const TEXT_SIZE_OPTIONS: { value: TextSize; label: string }[] = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
  { value: "extra_large", label: "Extra Large" },
];

export const SCAM_EXAMPLES = [
  "URGENT: Your Amazon account was charged $499. Press 1 to dispute or call 1-800-123-4567.",
  "This is the IRS. Pay $899 in gift cards within 24 hours or you will be arrested.",
  "Hi grandma, I'm in trouble and need money. Don't tell mom and dad. Send $500 by Zelle.",
  "Your Medicare card has been deactivated. Confirm your Social Security Number to reactivate.",
  "You won a free cruise! Click http://winner.tk/claim to verify your bank details.",
];

export const SUGGESTED_TUTOR_QUESTIONS = [
  "How do I join a Zoom video call?",
  "What is ChatGPT and is it safe?",
  "How do I send a photo by text message?",
  "How do I update my iPhone safely?",
  "What does two-factor authentication mean?",
  "How can I tell if an email is real?",
];

export const ACCESSIBILITY_DEFAULTS: AccessibilityPrefs = {
  textSize: "medium",
  highContrast: false,
  voiceEnabled: false,
  reducedMotion: false,
};

export const ACCESSIBILITY_STORAGE_KEY = "ssc:accessibility";
export const HISTORY_STORAGE_KEY = "ssc:local-history";
