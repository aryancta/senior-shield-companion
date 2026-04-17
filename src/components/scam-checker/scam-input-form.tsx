"use client";

import * as React from "react";
import { Clipboard, ImageUp, Loader2, Mic, Search, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { SCAM_EXAMPLES } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { useVoice } from "@/hooks/use-voice";

interface Props {
  value: string;
  onChange: (value: string) => void;
  loading: boolean;
  onAnalyze: () => void;
}

export function ScamInputForm({ value, onChange, loading, onAnalyze }: Props) {
  const { toast } = useToast();
  const fileRef = React.useRef<HTMLInputElement>(null);
  const { listening, start, stop, supportsRecognition } = useVoice();

  const onPaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onChange(text);
        toast({ title: "Pasted", description: "Message added from your clipboard." });
      }
    } catch {
      toast({
        title: "Could not access clipboard",
        description: "Please paste manually with Ctrl+V or long-press to paste.",
        variant: "destructive",
      });
    }
  };

  const onUpload = async (file: File) => {
    if (file.type === "text/plain") {
      const text = await file.text();
      onChange(text);
      toast({ title: "Loaded", description: "Used the text from your uploaded file." });
      return;
    }
    onChange(
      `[Image attached: ${file.name}]\nPlease type or paste the words you see in the image so we can check it.`,
    );
    toast({
      title: "Image attached",
      description:
        "Image OCR is a stretch feature. For now, please type or paste the message text.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Paste a message to check</CardTitle>
        <p className="text-base text-muted-foreground">
          Paste the suspicious text, email, or social media message. We will look for common scam
          warning signs and explain what to do.
        </p>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="scam-message" className="text-base font-semibold">
            Suspicious message
          </label>
          <Textarea
            id="scam-message"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Example: 'URGENT: Your Amazon account was charged $499. Press 1 to dispute.'"
            className="min-h-[200px] text-lg"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="lg" onClick={onPaste}>
            <Clipboard className="h-5 w-5" /> Paste from clipboard
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => fileRef.current?.click()}
          >
            <ImageUp className="h-5 w-5" /> Upload screenshot or text file
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.txt"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onUpload(file);
              e.target.value = "";
            }}
          />
          {supportsRecognition && (
            <Button
              type="button"
              variant={listening ? "destructive" : "outline"}
              size="lg"
              onClick={() => {
                if (listening) stop();
                else
                  start((text) => onChange((value ? value + "\n" : "") + text));
              }}
              aria-pressed={listening}
            >
              {listening ? <Square className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              {listening ? "Stop listening" : "Speak the message"}
            </Button>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Try an example
          </p>
          <div className="flex flex-wrap gap-2">
            {SCAM_EXAMPLES.map((example, i) => (
              <Badge
                key={i}
                variant="outline"
                className="cursor-pointer text-base hover:bg-accent"
                onClick={() => onChange(example)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") onChange(example);
                }}
              >
                {example.length > 60 ? `${example.slice(0, 60)}...` : example}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            We never share your message. Analysis happens on this device unless you opted into
            online AI.
          </p>
          <Button size="xl" onClick={onAnalyze} disabled={loading || !value.trim()}>
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
            {loading ? "Checking..." : "Check Message"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
