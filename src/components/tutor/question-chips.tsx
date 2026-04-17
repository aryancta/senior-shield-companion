import { Badge } from "@/components/ui/badge";

export function QuestionChips({
  questions,
  onSelect,
}: {
  questions: string[];
  onSelect: (q: string) => void;
}) {
  if (!questions.length) return null;
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Try a question
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((q, i) => (
          <Badge
            key={i}
            variant="outline"
            className="cursor-pointer text-base hover:bg-accent"
            onClick={() => onSelect(q)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onSelect(q);
            }}
          >
            {q}
          </Badge>
        ))}
      </div>
    </div>
  );
}
