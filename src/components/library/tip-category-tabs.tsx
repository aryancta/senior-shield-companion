"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "scams", label: "Scams" },
  { value: "passwords", label: "Passwords" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone calls" },
  { value: "ai_safety", label: "AI safety" },
  { value: "video_calls", label: "Video calls" },
];

export function TipCategoryTabs({ value, onChange }: Props) {
  return (
    <Tabs value={value} onValueChange={onChange}>
      <TabsList className="flex h-auto flex-wrap gap-1">
        {CATEGORIES.map((c) => (
          <TabsTrigger key={c.value} value={c.value}>
            {c.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
