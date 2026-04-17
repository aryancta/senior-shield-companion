"use client";

import * as React from "react";
import { Bookmark, BookmarkCheck, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useVoice } from "@/hooks/use-voice";
import type { SafetyTip } from "@/types";

const BOOKMARK_KEY = "ssc:bookmarks";

export function TipCard({ tip }: { tip: SafetyTip }) {
  const { speakText, supportsSpeech } = useVoice();
  const [bookmarked, setBookmarked] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(BOOKMARK_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      setBookmarked(list.includes(tip.id));
    } catch {}
  }, [tip.id]);

  const toggleBookmark = () => {
    try {
      const raw = localStorage.getItem(BOOKMARK_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      const next = list.includes(tip.id)
        ? list.filter((id) => id !== tip.id)
        : [...list, tip.id];
      localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      setBookmarked(next.includes(tip.id));
    } catch {}
  };

  const speakAll = () =>
    speakText(`${tip.title}. ${tip.summary}. ${tip.content}. Key takeaways: ${tip.keyTakeaways.join(". ")}`);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge variant="outline">{tip.category.replace("_", " ")}</Badge>
          <div className="flex gap-2">
            {supportsSpeech && (
              <Button variant="ghost" size="sm" onClick={speakAll}>
                <Volume2 className="h-4 w-4" /> Read aloud
              </Button>
            )}
            <Button
              variant={bookmarked ? "secondary" : "ghost"}
              size="sm"
              onClick={toggleBookmark}
              aria-pressed={bookmarked}
            >
              {bookmarked ? (
                <BookmarkCheck className="h-4 w-4" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
              {bookmarked ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
        <CardTitle className="mt-2">{tip.title}</CardTitle>
        <CardDescription className="text-base">{tip.summary}</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible>
          <AccordionItem value="content">
            <AccordionTrigger>Read full article</AccordionTrigger>
            <AccordionContent>
              <p className="text-base leading-relaxed">{tip.content}</p>
              {tip.keyTakeaways.length > 0 && (
                <div className="mt-4 rounded-2xl bg-muted p-4">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    What to do next
                  </p>
                  <ul className="list-disc space-y-1 pl-6 text-base">
                    {tip.keyTakeaways.map((k, i) => (
                      <li key={i}>{k}</li>
                    ))}
                  </ul>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
