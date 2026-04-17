import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { ACCESSIBILITY_DEFAULTS } from "@/lib/constants";

const SettingsSchema = z.object({
  textSize: z.enum(["small", "medium", "large", "extra_large"]),
  highContrast: z.boolean(),
  voiceEnabled: z.boolean(),
  reducedMotion: z.boolean(),
});

export async function GET() {
  try {
    const settings = await prisma.accessibilitySettings.findUnique({
      where: { id: "singleton" },
    });
    if (!settings) return NextResponse.json(ACCESSIBILITY_DEFAULTS);
    return NextResponse.json({
      textSize: settings.textSize,
      highContrast: settings.highContrast,
      voiceEnabled: settings.voiceEnabled,
      reducedMotion: settings.reducedMotion,
    });
  } catch {
    return NextResponse.json(ACCESSIBILITY_DEFAULTS);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = SettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, error: "Invalid settings" }, { status: 400 });
    }
    await prisma.accessibilitySettings.upsert({
      where: { id: "singleton" },
      update: parsed.data,
      create: { id: "singleton", ...parsed.data },
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: (err as Error).message },
      { status: 500 },
    );
  }
}
