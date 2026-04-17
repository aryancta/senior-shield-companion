import { Settings } from "lucide-react";
import { SettingsPanel } from "@/components/settings/settings-panel";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-base font-semibold uppercase text-primary">
          <Settings className="h-5 w-5" /> Accessibility Settings
        </p>
        <h1 className="text-3xl font-extrabold md:text-4xl">Make this app feel like yours</h1>
        <p className="text-lg text-muted-foreground">
          Bigger text, calmer motion, voice support, and high contrast are all just a tap away.
        </p>
      </header>
      <SettingsPanel />
    </div>
  );
}
