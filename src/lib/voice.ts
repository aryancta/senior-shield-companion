"use client";

export function isSpeechSynthesisAvailable() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function isSpeechRecognitionAvailable() {
  if (typeof window === "undefined") return false;
  return "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
}

export function speak(text: string, opts: { rate?: number; pitch?: number; lang?: string } = {}) {
  if (!isSpeechSynthesisAvailable()) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = opts.rate ?? 0.95;
    utterance.pitch = opts.pitch ?? 1;
    utterance.lang = opts.lang ?? "en-US";
    window.speechSynthesis.speak(utterance);
  } catch {
    // ignore
  }
}

export function stopSpeaking() {
  if (!isSpeechSynthesisAvailable()) return;
  window.speechSynthesis.cancel();
}

export function createRecognition(): any {
  if (!isSpeechRecognitionAvailable()) return null;
  const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const rec = new SR();
  rec.continuous = false;
  rec.interimResults = true;
  rec.lang = "en-US";
  return rec;
}
