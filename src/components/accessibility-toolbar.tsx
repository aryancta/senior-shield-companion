"use client";

import { Contrast, Mic, MicOff, Sparkles, Type, Volume2, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/hooks/use-accessibility";
import { TEXT_SIZE_OPTIONS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AccessibilityToolbar() {
  const a11y = useAccessibility();
  const { toast } = useToast();

  const announce = (msg: string) => toast({ title: "Updated", description: msg });

  return (
    <div
      role="region"
      aria-label="Accessibility controls"
      className="sticky top-0 z-40 w-full border-b-2 border-border bg-secondary text-secondary-foreground"
    >
      <div className="container mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2">
        <div className="hidden items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground sm:flex">
          <Sparkles className="h-4 w-4" aria-hidden />
          Accessibility
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-10 gap-2">
                <Type className="h-5 w-5" aria-hidden /> Text Size
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Text Size</DropdownMenuLabel>
              {TEXT_SIZE_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.value}
                  onSelect={() => {
                    a11y.set({ textSize: opt.value });
                    announce(`Text size: ${opt.label}`);
                  }}
                  className={a11y.textSize === opt.value ? "bg-accent" : ""}
                >
                  {opt.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant={a11y.highContrast ? "default" : "outline"}
            size="sm"
            className="h-10 gap-2"
            onClick={() => {
              a11y.set({ highContrast: !a11y.highContrast });
              announce(`High contrast ${!a11y.highContrast ? "on" : "off"}`);
            }}
            aria-pressed={a11y.highContrast}
          >
            <Contrast className="h-5 w-5" aria-hidden />
            <span>Contrast</span>
          </Button>

          <Button
            variant={a11y.voiceEnabled ? "default" : "outline"}
            size="sm"
            className="h-10 gap-2"
            onClick={() => {
              a11y.set({ voiceEnabled: !a11y.voiceEnabled });
              announce(`Voice ${!a11y.voiceEnabled ? "on" : "off"}`);
            }}
            aria-pressed={a11y.voiceEnabled}
          >
            {a11y.voiceEnabled ? (
              <Mic className="h-5 w-5" aria-hidden />
            ) : (
              <MicOff className="h-5 w-5" aria-hidden />
            )}
            <span>Voice</span>
          </Button>

          <Button
            variant={a11y.reducedMotion ? "default" : "outline"}
            size="sm"
            className="h-10 gap-2"
            onClick={() => {
              a11y.set({ reducedMotion: !a11y.reducedMotion });
              announce(`Reduced motion ${!a11y.reducedMotion ? "on" : "off"}`);
            }}
            aria-pressed={a11y.reducedMotion}
          >
            <Wind className="h-5 w-5" aria-hidden />
            <span>Calm Motion</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-10 gap-2"
            onClick={() => {
              try {
                window.speechSynthesis?.cancel();
              } catch {}
              announce("Stopped all spoken audio");
            }}
            aria-label="Stop reading aloud"
          >
            <Volume2 className="h-5 w-5" aria-hidden /> Stop Audio
          </Button>
        </div>
      </div>
    </div>
  );
}
