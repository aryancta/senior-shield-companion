"use client";

import * as React from "react";
import {
  createRecognition,
  isSpeechRecognitionAvailable,
  isSpeechSynthesisAvailable,
  speak,
  stopSpeaking,
} from "@/lib/voice";

export function useVoice() {
  const [listening, setListening] = React.useState(false);
  const [speaking, setSpeaking] = React.useState(false);
  const [transcript, setTranscript] = React.useState("");
  const recognitionRef = React.useRef<any>(null);
  const supportsRecognition = React.useMemo(() => isSpeechRecognitionAvailable(), []);
  const supportsSpeech = React.useMemo(() => isSpeechSynthesisAvailable(), []);

  React.useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop?.();
      } catch {}
      stopSpeaking();
    };
  }, []);

  const start = React.useCallback(
    (onResult?: (text: string) => void) => {
      if (!supportsRecognition) return;
      try {
        const rec = createRecognition();
        if (!rec) return;
        recognitionRef.current = rec;
        setTranscript("");
        rec.onresult = (event: any) => {
          let interim = "";
          let final = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const text = event.results[i][0].transcript;
            if (event.results[i].isFinal) final += text;
            else interim += text;
          }
          const combined = (final + " " + interim).trim();
          setTranscript(combined);
          if (final && onResult) onResult(final.trim());
        };
        rec.onend = () => setListening(false);
        rec.onerror = () => setListening(false);
        rec.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    },
    [supportsRecognition],
  );

  const stop = React.useCallback(() => {
    try {
      recognitionRef.current?.stop?.();
    } catch {}
    setListening(false);
  }, []);

  const speakText = React.useCallback(
    (text: string) => {
      if (!supportsSpeech) return;
      stopSpeaking();
      setSpeaking(true);
      speak(text);
      const interval = setInterval(() => {
        if (!window.speechSynthesis.speaking) {
          setSpeaking(false);
          clearInterval(interval);
        }
      }, 200);
    },
    [supportsSpeech],
  );

  const stopSpeak = React.useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, []);

  return {
    listening,
    speaking,
    transcript,
    supportsRecognition,
    supportsSpeech,
    start,
    stop,
    speakText,
    stopSpeak,
  };
}
