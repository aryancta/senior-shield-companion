import type { PracticeScenario } from "@/types";

export const practiceScenarios: PracticeScenario[] = [
  {
    id: "join-zoom-call",
    title: "Join a Zoom video call",
    category: "video_call",
    description:
      "Practice opening a video call link from a family member without worrying about real settings.",
    steps: [
      "Open the email or text message that has the meeting link.",
      "Tap the blue link that begins with 'https://zoom.us'.",
      "If asked, tap 'Open in Zoom' or 'Open in Browser'.",
      "Type your name (first name is fine) and tap 'Join'.",
      "When the camera asks for permission, tap 'Allow'.",
      "Tap the microphone icon to unmute when you are ready to speak.",
    ],
    encouragement:
      "Wonderful work. You can now join a video call with your family any time.",
    difficulty: "easy",
  },
  {
    id: "send-photo-text",
    title: "Send a photo by text message",
    category: "photo_sharing",
    description:
      "Walk through the safe steps for attaching a picture from your phone in a text message.",
    steps: [
      "Open the Messages app on your phone.",
      "Tap the conversation with the person you want to send a picture to.",
      "Tap the camera or '+' icon next to the typing box.",
      "Choose 'Photo Library' and pick the picture you want to send.",
      "Tap 'Done' or 'Choose'.",
      "Tap the blue arrow to send the message.",
    ],
    encouragement: "Beautiful! Your photo is on its way.",
    difficulty: "easy",
  },
  {
    id: "spot-text-scam",
    title: "Spot a suspicious text message",
    category: "scam_awareness",
    description: "Practice deciding what to do when a strange text arrives.",
    steps: [
      "Read the message slowly. Notice if it sounds urgent or scary.",
      "Look for spelling errors or links that do not match the company.",
      "Do NOT tap any links and do NOT call the number in the message.",
      "Take a screenshot or copy the text to share with the SeniorShield Companion.",
      "Use the Scam Checker to see why the message is risky.",
      "Delete the message or report it to your phone carrier (e.g., forward to 7726).",
    ],
    encouragement: "You did the right thing. Pause, check, and never react in panic.",
    difficulty: "easy",
  },
  {
    id: "use-ai-safely",
    title: "Use an AI assistant safely",
    category: "ai_basics",
    description: "Practice asking an AI assistant a question without sharing private details.",
    steps: [
      "Open the AI app or website (such as the Tech Tutor in this app).",
      "Type your question in plain English. Pretend you are asking a friend.",
      "Never include passwords, Social Security numbers, or bank info.",
      "Read the answer slowly. If it is confusing, ask for it 'simpler'.",
      "If the AI suggests an action involving money or downloads, stop and ask family.",
      "Close the chat when you are done.",
    ],
    encouragement: "Excellent. You can now use AI helpers with confidence and safety.",
    difficulty: "medium",
  },
  {
    id: "verify-caller",
    title: "Verify a suspicious phone caller",
    category: "scam_awareness",
    description: "Practice the safe routine when someone unexpected calls about money or accounts.",
    steps: [
      "Stay calm. Tell the caller you will call them back.",
      "Hang up the phone. Real banks and the IRS will not pressure you.",
      "Look up the official phone number on the back of your card or bill.",
      "Call that official number yourself to confirm if anything is wrong.",
      "If it was a scam, share the story with your family or senior center.",
    ],
    encouragement: "Brilliant. Hanging up is always safe and never rude.",
    difficulty: "medium",
  },
];
