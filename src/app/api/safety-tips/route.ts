import { NextResponse } from "next/server";
import { safetyTips } from "@/lib/safety-tips";
import { prisma } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search")?.toLowerCase();

  let tips: typeof safetyTips;

  try {
    const dbTips = await prisma.safetyTip.findMany({
      where: category ? { category } : undefined,
      orderBy: { title: "asc" },
    });
    if (dbTips.length > 0) {
      tips = dbTips.map((t) => ({
        id: t.slug,
        title: t.title,
        category: t.category,
        summary: t.summary,
        content: t.content,
        keyTakeaways: safeJsonParse<string[]>(t.keyTakeaways, []),
      }));
    } else {
      tips = safetyTips;
    }
  } catch {
    tips = safetyTips;
  }

  if (category) tips = tips.filter((t) => t.category === category);
  if (search) {
    tips = tips.filter(
      (t) =>
        t.title.toLowerCase().includes(search) ||
        t.summary.toLowerCase().includes(search) ||
        t.content.toLowerCase().includes(search),
    );
  }

  return NextResponse.json({ tips });
}
