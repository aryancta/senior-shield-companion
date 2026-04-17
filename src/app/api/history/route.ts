import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { safeJsonParse } from "@/lib/utils";

const SaveSchema = z.object({
  type: z.enum(["scam_check", "tutor_session"]),
  title: z.string().min(1).max(200),
  payload: z.record(z.any()).default({}),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const limit = Math.min(Number(searchParams.get("limit") ?? 50), 200);
  try {
    const items = await prisma.historyEntry.findMany({
      where: type ? { type } : undefined,
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return NextResponse.json({
      items: items.map((it) => ({
        id: it.id,
        type: it.type,
        title: it.title,
        preview: it.preview,
        payload: safeJsonParse(it.payload, {}),
        createdAt: it.createdAt.toISOString(),
      })),
    });
  } catch (err) {
    return NextResponse.json({ items: [], warning: (err as Error).message });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SaveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const { type, title, payload } = parsed.data;
    const preview = String(
      payload.preview ??
        payload.summary ??
        payload.answer ??
        payload.message ??
        title ??
        "Saved item",
    ).slice(0, 220);
    const entry = await prisma.historyEntry.create({
      data: {
        type,
        title,
        preview,
        payload: JSON.stringify(payload),
      },
    });
    return NextResponse.json({ success: true, id: entry.id });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: (err as Error).message },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  try {
    await prisma.historyEntry.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}
