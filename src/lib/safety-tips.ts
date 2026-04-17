import type { SafetyTip } from "@/types";

export const safetyTips: SafetyTip[] = [
  {
    id: "spot-text-scams",
    title: "How to spot text message scams",
    category: "scams",
    summary: "Five quick clues that a text message is not real.",
    content:
      "Scam text messages often try to scare you into acting quickly. Real banks, hospitals, and government agencies will not text you a link to fix an emergency. Watch for messages that say 'urgent', 'final notice', or threaten arrest. Look closely at links: real sites end in .com, .gov, or .org -- not .tk or random letters. If a text claims to be from a family member in trouble, call that person directly using a number you already have saved.",
    keyTakeaways: [
      "Pause before tapping any link in a text message.",
      "Real organizations rarely ask for action through a text.",
      "Forward suspicious texts to 7726 (SPAM) and then delete them.",
    ],
  },
  {
    id: "strong-passwords",
    title: "Building strong passwords you can remember",
    category: "passwords",
    summary: "Make passwords that are easy for you and hard for criminals.",
    content:
      "A strong password is at least twelve characters long and uses words that mean something to you but not to a stranger. A great trick is the 'three random words' method, like 'sunflower-orange-violin'. Avoid using your birthday, pet's name, or street address. Write your passwords in a small notebook kept somewhere safe at home. Never share a password through email or over the phone, even if the caller sounds official.",
    keyTakeaways: [
      "Use three random words joined together.",
      "Never reuse the same password for your bank and email.",
      "Write passwords in a notebook, not in a text or email.",
    ],
  },
  {
    id: "email-red-flags",
    title: "Reading emails safely",
    category: "email",
    summary: "How to look at an email without falling into a trap.",
    content:
      "Before clicking any link or button in an email, hover your mouse (or long-press on a phone) to preview the link. If the address looks strange, like 'amaz0n-secure.tk', do not click it. Look at the sender's full email address, not just the name. A real Apple email will end in '@apple.com', not '@apple-support.help'. When in doubt, open a new browser tab and go to the official website yourself.",
    keyTakeaways: [
      "Hover or long-press to preview a link before tapping.",
      "The sender's address must match the company exactly.",
      "Open the company's website yourself instead of clicking email links.",
    ],
  },
  {
    id: "phone-call-safety",
    title: "Staying safe on phone calls",
    category: "phone",
    summary: "What to do when a stranger calls about your money.",
    content:
      "Scammers often pretend to be the IRS, Medicare, or a grandchild in trouble. Real agencies never ask for payment in gift cards, cryptocurrency, or wire transfers. If you feel rushed or scared, that is a sign to hang up. It is always polite and safe to say 'I will call you back' and then verify the number through an official source. Share the call with a trusted family member -- you are not alone.",
    keyTakeaways: [
      "If they ask for gift cards, it is a scam.",
      "It is okay to hang up at any time.",
      "Verify by calling the company's official number yourself.",
    ],
  },
  {
    id: "ai-tools-safe",
    title: "Using AI helpers responsibly",
    category: "ai_safety",
    summary: "What you can and cannot trust an AI assistant to do.",
    content:
      "AI assistants like ChatGPT can help you write a letter, summarize a recipe, or explain a tech term. But they sometimes make mistakes, especially about facts, medical advice, or money. Treat AI like a friendly student helper -- helpful for ideas, but always check important information with a person or trusted website. Never share passwords, account numbers, Social Security numbers, or one-time codes with any AI tool.",
    keyTakeaways: [
      "AI is helpful but can be wrong -- double check important details.",
      "Never paste passwords or account numbers into an AI.",
      "Ask the AI to explain its answer in simpler words if needed.",
    ],
  },
  {
    id: "video-call-comfort",
    title: "Feeling comfortable on video calls",
    category: "video_calls",
    summary: "Simple tips for happy video chats with family.",
    content:
      "Sit so a window is in front of you, not behind you. Place the device at eye level using a stack of books or a stand. Test your microphone before the call by saying a few words. If you cannot hear the other person, check the speaker icon for a red line through it. It is okay to ask the other person to slow down or speak louder.",
    keyTakeaways: [
      "Light should come from in front of you.",
      "Tap the microphone icon to mute or unmute yourself.",
      "Practice with a family member before an important call.",
    ],
  },
];
