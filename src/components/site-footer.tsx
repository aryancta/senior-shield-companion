import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-2 border-border bg-card">
      <div className="container mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-6 w-6" aria-hidden />
          </span>
          <div className="text-base">
            <p className="font-semibold">{APP_NAME}</p>
            <p className="text-muted-foreground">
              A friendly digital coach for senior centers, libraries, and family helpers.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-base md:grid-cols-3">
          <Link className="hover:underline" href="/scam-checker">Scam Checker</Link>
          <Link className="hover:underline" href="/tutor">Tech Tutor</Link>
          <Link className="hover:underline" href="/practice">Practice Mode</Link>
          <Link className="hover:underline" href="/library">Safety Tips</Link>
          <Link className="hover:underline" href="/history">History</Link>
          <Link className="hover:underline" href="/settings">Settings</Link>
        </div>
        <p className="text-sm text-muted-foreground md:text-right">
          Need a helper now? Call your senior center or trusted family member.
          <br />Built with care by Aryan Choudhary.
        </p>
      </div>
    </footer>
  );
}
