import { PrismaClient } from "@prisma/client";
import { practiceScenarios } from "../src/lib/practice-content";
import { safetyTips } from "../src/lib/safety-tips";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  for (const scenario of practiceScenarios) {
    await prisma.practiceScenario.upsert({
      where: { slug: scenario.id },
      update: {
        title: scenario.title,
        category: scenario.category,
        description: scenario.description,
        steps: JSON.stringify(scenario.steps),
        encouragement: scenario.encouragement,
        difficulty: scenario.difficulty,
      },
      create: {
        slug: scenario.id,
        title: scenario.title,
        category: scenario.category,
        description: scenario.description,
        steps: JSON.stringify(scenario.steps),
        encouragement: scenario.encouragement,
        difficulty: scenario.difficulty,
      },
    });
  }

  for (const tip of safetyTips) {
    await prisma.safetyTip.upsert({
      where: { slug: tip.id },
      update: {
        title: tip.title,
        category: tip.category,
        summary: tip.summary,
        content: tip.content,
        keyTakeaways: JSON.stringify(tip.keyTakeaways),
      },
      create: {
        slug: tip.id,
        title: tip.title,
        category: tip.category,
        summary: tip.summary,
        content: tip.content,
        keyTakeaways: JSON.stringify(tip.keyTakeaways),
      },
    });
  }

  await prisma.accessibilitySettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      textSize: "medium",
      highContrast: false,
      voiceEnabled: false,
      reducedMotion: false,
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
