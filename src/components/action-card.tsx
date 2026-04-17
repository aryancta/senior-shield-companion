import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  title: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
  accent?: "primary" | "warning" | "success";
}

const accentMap = {
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning-foreground",
  success: "bg-success/10 text-success",
};

export function ActionCard({ title, description, href, cta, icon: Icon, accent = "primary" }: Props) {
  return (
    <Card className="flex h-full flex-col transition-shadow hover:shadow-md focus-within:shadow-md">
      <CardHeader>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${accentMap[accent]}`}>
          <Icon className="h-8 w-8" aria-hidden />
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
        <CardDescription className="text-lg">{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <Button asChild size="lg" className="w-full">
          <Link href={href}>
            {cta} <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
