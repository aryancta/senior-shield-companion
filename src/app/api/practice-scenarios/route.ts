import { NextResponse } from "next/server";
import { practiceScenarios } from "@/lib/practice-content";
import { prisma } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  try {
    const dbScenarios = await prisma.practiceScenario.findMany({
      where: category ? { category } : undefined,
      orderBy: { title: "asc" },
    });
    if (dbScenarios.length > 0) {
      return NextResponse.json({
        scenarios: dbScenarios.map((s) => ({
          id: s.slug,
          title: s.title,
          category: s.category,
          description: s.description,
          steps: safeJsonParse<string[]>(s.steps, []),
          encouragement: s.encouragement,
          difficulty: s.difficulty,
        })),
      });
    }
  } catch {
    // fall through to in-memory
  }

  const filtered = category
    ? practiceScenarios.filter((s) => s.category === category)
    : practiceScenarios;
  return NextResponse.json({ scenarios: filtered });
}
