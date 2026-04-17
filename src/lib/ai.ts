import type { ScamAnalysisResult, TutorMessage, TutorResponse, TutorMode, SourceType } from "@/types";
import { analyzeScamHeuristic } from "@/lib/scam-analysis";

const AI_MODE = process.env.AI_MODE || "mock";

export async function analyzeScamWithAI(message: string, sourceType: SourceType = "text"): Promise<ScamAnalysisResult> {
  // Always start with deterministic heuristic so we always have a useful answer.
  const heuristic = analyzeScamHeuristic(message, sourceType);

  if (AI_MODE !== "openai" || !process.env.OPENAI_API_KEY) {
    return { ...heuristic, rawModelOutput: "(mock AI mode -- using deterministic heuristic)" };
  }

  try {
    const prompt = buildScamPrompt(message);
    const aiText = await callOpenAI(prompt, "You are SeniorShield, an AI safety coach for senior citizens.");
    const parsed = tryParseJson(aiText);
    if (parsed && typeof parsed.riskScore === "number") {
      return {
        ...heuristic,
        ...parsed,
        rawModelOutput: aiText,
      };
    }
    return { ...heuristic, rawModelOutput: aiText };
  } catch (err) {
    return { ...heuristic, rawModelOutput: `(AI fallback used: ${(err as Error).message})` };
  }
}

export async function answerTutorQuestion(
  question: string,
  history: TutorMessage[] = [],
  mode: TutorMode = "plain",
): Promise<TutorResponse> {
  const fallback = buildMockTutorAnswer(question, mode);
  if (AI_MODE !== "openai" || !process.env.OPENAI_API_KEY) {
    return fallback;
  }
  try {
    const system =
      "You are SeniorShield, a kind tech tutor for senior citizens. Reply in short paragraphs and numbered steps. Avoid jargon. Always include a brief safety reminder.";
    const conversation = history
      .slice(-6)
      .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
      .join("\n");
    const userPrompt = `${conversation}\nUSER: ${question}\nReply as JSON with keys answer, steps (array of short steps), safetyNote, followUpQuestions (array of 3 short questions).`;
    const aiText = await callOpenAI(userPrompt, system);
    const parsed = tryParseJson(aiText);
    if (parsed && typeof parsed.answer === "string") {
      return {
        answer: parsed.answer,
        steps: Array.isArray(parsed.steps) ? parsed.steps : fallback.steps,
        safetyNote: parsed.safetyNote || fallback.safetyNote,
        followUpQuestions: Array.isArray(parsed.followUpQuestions)
          ? parsed.followUpQuestions
          : fallback.followUpQuestions,
        audioText: parsed.answer,
      };
    }
    return fallback;
  } catch {
    return fallback;
  }
}

function buildScamPrompt(message: string) {
  return `Analyze this message for scam risk. Respond ONLY with valid JSON containing: riskScore (0-100), riskLevel ("safe"|"caution"|"likely_scam"), summary (1-2 short sentences in plain English), redFlags (array of 3-6 short bullet strings), recommendedAction (single short paragraph), safeReply (one short sentence the senior could send), confidence (0-1).\n\nMESSAGE:\n"""${message}"""`;
}

function buildMockTutorAnswer(question: string, mode: TutorMode): TutorResponse {
  const q = question.toLowerCase();

  let answer = "Great question. Let's take it one calm step at a time.";
  let steps: string[] = [];
  let safetyNote =
    "Remember: never share passwords, one-time codes, or your Social Security number with anyone -- not even tech support.";
  let followUpQuestions = [
    "Can you make this even simpler?",
    "What should I do if it does not work?",
    "Where can I practice this safely?",
  ];

  if (q.includes("zoom") || q.includes("video") || q.includes("call")) {
    answer = "Joining a Zoom call is easier than it looks. You'll usually receive a link by email or text -- tap that link to join.";
    steps = [
      "Open the email or text that has the meeting link.",
      "Tap the blue link that starts with 'zoom.us'.",
      "If asked, tap 'Open in Zoom' or 'Join from Browser'.",
      "Type your first name and tap 'Join'.",
      "Tap the microphone icon to speak when you're ready.",
    ];
    followUpQuestions = [
      "How do I turn my camera off?",
      "What if I don't hear anything?",
      "How do I leave the meeting?",
    ];
  } else if (q.includes("chatgpt") || q.includes("ai")) {
    answer =
      "ChatGPT is a friendly AI assistant you can chat with like you're texting a helpful student. It is free for basic use, but it can be wrong, so always double-check important details.";
    steps = [
      "Open chat.openai.com or another AI tool you trust.",
      "Type your question in plain English.",
      "Read the answer slowly. Ask 'can you simplify that?' if needed.",
      "Never share passwords, bank numbers, or Social Security numbers.",
    ];
    followUpQuestions = [
      "What can I ask AI to help me with?",
      "Is ChatGPT safe to use?",
      "How do I get a simpler answer?",
    ];
  } else if (q.includes("email")) {
    answer =
      "Real emails come from official addresses. If it looks rushed, scary, or has a strange link, treat it carefully.";
    steps = [
      "Look at the sender's full email address.",
      "Hover or long-press the link to preview where it goes.",
      "If it doesn't match the company, do not click.",
      "Open the company's website yourself to log in safely.",
    ];
    followUpQuestions = [
      "What is phishing?",
      "How do I report a fake email?",
      "Can I check a link without clicking it?",
    ];
  } else if (q.includes("two") || q.includes("2fa") || q.includes("verification")) {
    answer =
      "Two-factor authentication adds a second lock to your account. After your password, you also need a quick code from your phone.";
    steps = [
      "Open the account settings (for example, Gmail or your bank).",
      "Look for 'Two-Factor Authentication' or 'Extra Security'.",
      "Choose to receive codes by text message or an app.",
      "Practice signing in once so you know how it feels.",
    ];
    followUpQuestions = [
      "What if I lose my phone?",
      "Should I use an app or text message?",
      "Is two-factor really necessary?",
    ];
  } else if (q.includes("photo") || q.includes("picture")) {
    answer = "Sharing a photo by text is a great way to stay close. Open Messages and use the camera or '+' button.";
    steps = [
      "Open the Messages app on your phone.",
      "Tap the conversation with the person you want to message.",
      "Tap the camera or '+' icon next to the typing box.",
      "Choose a photo from your library and tap Send.",
    ];
    followUpQuestions = [
      "How do I send several photos at once?",
      "Can I send a video the same way?",
      "How do I save a photo someone sent me?",
    ];
  } else if (q.includes("update") || q.includes("iphone") || q.includes("ipad")) {
    answer =
      "Updating your phone keeps it safer. It is a good thing -- updates fix problems and protect your information.";
    steps = [
      "Plug your phone in and connect to Wi-Fi.",
      "Open Settings and tap General.",
      "Tap Software Update.",
      "Tap Download and Install. Type your phone passcode if asked.",
      "Let the phone finish -- it may take 10 to 30 minutes.",
    ];
    followUpQuestions = [
      "Will I lose my photos?",
      "How often should I update?",
      "What is the difference between an update and an upgrade?",
    ];
  } else {
    steps = [
      "Tell me what kind of device you are using (phone, tablet, computer).",
      "Describe the screen you see right now in your own words.",
      "I will give you the next step in plain English.",
      "If anything feels confusing, just type 'simpler please'.",
    ];
  }

  if (mode === "simplified") {
    answer = simplify(answer);
    steps = steps.map(simplify);
  }

  return { answer, steps, safetyNote, followUpQuestions, audioText: `${answer} ${steps.join(". ")}` };
}

function simplify(text: string) {
  return text
    .replace(/authentication/gi, "extra check")
    .replace(/configuration/gi, "settings")
    .replace(/credentials/gi, "login info")
    .replace(/install/gi, "set up")
    .replace(/(\b)download(\b)/gi, "$1get$2");
}

async function callOpenAI(userPrompt: string, system: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY!;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: system },
        { role: "user", content: userPrompt },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI request failed: ${res.status}`);
  const json = (await res.json()) as any;
  return json.choices?.[0]?.message?.content ?? "";
}

function tryParseJson(text: string): any | null {
  if (!text) return null;
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  try {
    return JSON.parse(raw);
  } catch {
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(raw.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}
