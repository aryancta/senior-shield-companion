import Link from "next/link";
import { ArrowRight, PlayCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border-2 border-border bg-gradient-to-br from-accent via-card to-background p-8 md:p-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div className="space-y-6">
          <Badge variant="secondary" className="gap-2 text-base">
            <ShieldCheck className="h-4 w-4" /> Built for senior centers and family helpers
          </Badge>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            A calm digital helper that explains tech and spots scams.
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            SeniorShield Companion gives you one safe place to check a suspicious message,
            ask a tech question in plain English, or practice common tasks step by step.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl">
              <Link href="/scam-checker">
                Check a message <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link href="/demo">
                <PlayCircle className="h-5 w-5" /> Try the guided demo
              </Link>
            </Button>
          </div>
          <p className="text-base text-muted-foreground">
            No account needed. Works on phone, tablet, and computer.
          </p>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-sm rounded-3xl border-2 border-border bg-card p-6 shadow-xl">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase text-muted-foreground">Sample check</p>
              <div className="rounded-2xl bg-muted p-4 text-base">
                "URGENT: Your Amazon account was charged $499. Press 1 to dispute."
              </div>
              <div className="flex items-center justify-between rounded-2xl border-2 border-destructive/40 bg-destructive/10 p-4">
                <div>
                  <p className="text-sm font-semibold text-destructive">Likely Scam</p>
                  <p className="text-2xl font-bold">88 / 100</p>
                </div>
                <ShieldCheck className="h-10 w-10 text-destructive" aria-hidden />
              </div>
              <ul className="space-y-1 text-base">
                <li>- Pretends to be a real company</li>
                <li>- Uses urgent language to pressure you</li>
                <li>- Asks you to call or click quickly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
