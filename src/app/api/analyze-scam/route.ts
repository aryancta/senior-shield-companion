import { NextResponse } from "next/server";
import { z } from "zod";
import { analyzeScamWithAI } from "@/lib/ai";

const RequestSchema = z.object({
  message: z.string().min(1).max(8000),
  sourceType: z.enum(["text", "email", "screenshot"]).default("text"),
  locale: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }
    const result = await analyzeScamWithAI(parsed.data.message, parsed.data.sourceType);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to analyze message", message: (err as Error).message },
      { status: 500 },
    );
  }
}
