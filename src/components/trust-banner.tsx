import { Lock, Heart, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

export function TrustBanner() {
  const items = [
    {
      icon: Lock,
      title: "Private by design",
      body: "Your messages are analyzed locally when possible and never sold or shared.",
    },
    {
      icon: Heart,
      title: "Built for kindness",
      body: "Calm language, no jargon, no judgment. We are here to help you feel confident.",
    },
    {
      icon: Eye,
      title: "Easy to read",
      body: "Large text, strong contrast, and voice support are always one tap away.",
    },
  ];
  return (
    <Card className="grid gap-6 p-8 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.title} className="flex gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <item.icon className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-base text-muted-foreground">{item.body}</p>
          </div>
        </div>
      ))}
    </Card>
  );
}
