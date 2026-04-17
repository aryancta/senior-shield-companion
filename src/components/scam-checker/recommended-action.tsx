import { CheckCircle2, MessageSquareReply } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function RecommendedAction({
  action,
  safeReply,
}: {
  action: string;
  safeReply?: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <CheckCircle2 className="h-6 w-6 text-success" aria-hidden /> Recommended next step
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-lg leading-relaxed">{action}</p>
        {safeReply ? (
          <div className="rounded-2xl border-2 border-border bg-muted p-4">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              <MessageSquareReply className="h-4 w-4" aria-hidden /> Safe reply you can send
            </p>
            <p className="text-base italic">{safeReply}</p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
