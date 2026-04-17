import { AlertTriangle } from "lucide-react";

export function RedFlagList({ flags }: { flags: string[] }) {
  if (!flags.length) {
    return (
      <p className="text-base text-muted-foreground">
        No common scam warning signs were found in this message.
      </p>
    );
  }
  return (
    <ul className="space-y-3">
      {flags.map((flag, i) => (
        <li key={i} className="flex gap-3 rounded-xl border-2 border-warning/40 bg-warning/10 p-4">
          <AlertTriangle className="h-6 w-6 shrink-0 text-warning" aria-hidden />
          <p className="text-base font-medium leading-relaxed">{flag}</p>
        </li>
      ))}
    </ul>
  );
}
