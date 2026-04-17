"use client";

import { Contrast, Mic, RotateCcw, Type, Volume2, Wind } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAccessibility } from "@/hooks/use-accessibility";
import { TEXT_SIZE_OPTIONS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

export function SettingsPanel() {
  const a11y = useAccessibility();
  const { toast } = useToast();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Accessibility settings</CardTitle>
        <CardDescription className="text-base">
          Adjust the app to feel comfortable for you. Your changes save automatically.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Setting
          icon={<Type className="h-6 w-6" aria-hidden />}
          title="Text size"
          description="Make words bigger or smaller across every page."
        >
          <Select value={a11y.textSize} onValueChange={(v) => a11y.set({ textSize: v as any })}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEXT_SIZE_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Setting>

        <Setting
          icon={<Contrast className="h-6 w-6" aria-hidden />}
          title="High contrast mode"
          description="Use a near-black background with bright text and stronger borders."
        >
          <SwitchRow
            checked={a11y.highContrast}
            onChange={(v) => a11y.set({ highContrast: v })}
            label="Toggle high contrast"
          />
        </Setting>

        <Setting
          icon={<Mic className="h-6 w-6" aria-hidden />}
          title="Voice input"
          description="Use your microphone to speak instead of type."
        >
          <SwitchRow
            checked={a11y.voiceEnabled}
            onChange={(v) => a11y.set({ voiceEnabled: v })}
            label="Toggle voice input"
          />
        </Setting>

        <Setting
          icon={<Volume2 className="h-6 w-6" aria-hidden />}
          title="Read responses aloud"
          description="Tap a 'Read aloud' button on any answer to hear it spoken."
        >
          <SwitchRow
            checked={a11y.voiceEnabled}
            onChange={(v) => a11y.set({ voiceEnabled: v })}
            label="Toggle read aloud"
          />
        </Setting>

        <Setting
          icon={<Wind className="h-6 w-6" aria-hidden />}
          title="Calm motion"
          description="Reduce animations and transitions throughout the app."
        >
          <SwitchRow
            checked={a11y.reducedMotion}
            onChange={(v) => a11y.set({ reducedMotion: v })}
            label="Toggle calm motion"
          />
        </Setting>

        <div className="flex justify-end pt-2">
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              a11y.reset();
              toast({ title: "Reset", description: "Settings restored to defaults." });
            }}
          >
            <RotateCcw className="h-5 w-5" /> Reset to defaults
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Setting({
  icon,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-border p-5">
      <div className="flex max-w-xl items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
          {icon}
        </span>
        <div>
          <Label className="text-lg">{title}</Label>
          <p className="text-base text-muted-foreground">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function SwitchRow({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
      <span className="text-base font-semibold">{checked ? "On" : "Off"}</span>
    </div>
  );
}
