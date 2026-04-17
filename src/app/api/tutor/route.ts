import { NextResponse } from "next/server";
import { z } from "zod";
import { answerTutorQuestion } from "@/lib/ai";

const RequestSchema = z.object({
  question: z.string().min(1).max(2000),
  conversationHistory: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      }),
    )
    .optional()
    .default([]),
  mode: z.enum(["plain", "step_by_step", "simplified"]).default("plain"),
  voiceEnabled: z.boolean().optional().default(false),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const { question, conversationHistory, mode } = parsed.data;
    const result = await answerTutorQuestion(question, conversationHistory, mode);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to answer question", message: (err as Error).message },
      { status: 500 },
    );
  }
}
