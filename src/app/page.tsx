import Link from "next/link";
import { GraduationCap, PlayCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Hero } from "@/components/hero";
import { ActionCard } from "@/components/action-card";
import { TrustBanner } from "@/components/trust-banner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="space-y-12">
      <Hero />

      <section aria-labelledby="actions" className="space-y-6">
        <div className="space-y-2">
          <h2 id="actions" className="text-2xl font-bold md:text-3xl">
            What would you like to do?
          </h2>
          <p className="text-lg text-muted-foreground">
            Pick one of the three calm helpers below. You can always come back here.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <ActionCard
            title="Check a Message"
            description="Paste a suspicious text or email and get a clear safety score in plain English."
            href="/scam-checker"
            cta="Open Scam Checker"
            icon={ShieldCheck}
            accent="warning"
          />
          <ActionCard
            title="Ask a Question"
            description="Talk with a friendly tech tutor that answers in short, easy steps."
            href="/tutor"
            cta="Open Tech Tutor"
            icon={Sparkles}
            accent="primary"
          />
          <ActionCard
            title="Practice a Task"
            description="Walk through joining a video call, sending a photo, or spotting a scam."
            href="/practice"
            cta="Open Practice Mode"
            icon={GraduationCap}
            accent="success"
          />
        </div>
      </section>

      <TrustBanner />

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Want a quick tour?</CardTitle>
            <CardDescription className="text-lg">
              Watch the guided demo to see how SeniorShield Companion checks a real scam message
              and explains the warning signs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild size="lg" variant="outline">
              <Link href="/demo">
                <PlayCircle className="h-5 w-5" /> Start the demo
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Helpful for staff &amp; family</CardTitle>
            <CardDescription className="text-lg">
              Senior center staff and family helpers can review saved scam checks and tutor
              questions on the History page.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link href="/library">Open Safety Tips</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/history">View History</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
