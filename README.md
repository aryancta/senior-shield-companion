# SeniorShield Companion

> A calm, voice-friendly digital helper that teaches seniors how to use technology and warns them about scams.

SeniorShield Companion gives senior citizens one trustworthy place to **check a suspicious message**, **ask a tech question in plain English**, and **practice common digital tasks**. Everything is built with oversized controls, strong contrast, optional voice input/output, and a calm visual tone designed for senior centers, libraries, and family helpers.

![Hero placeholder](./public/logo.svg)

> _Screenshots placeholder — add screenshots of `/`, `/scam-checker`, `/tutor`, `/practice`, `/library`, `/history`, `/settings`, and `/demo` here when running the app._

## Features

- **Senior-friendly home dashboard** with three calm primary actions and a trust banner.
- **Scam Message Checker** that scores risk 0–100, highlights specific red flags, and suggests a safe next step.
- **Plain-language Tech Tutor** with suggested questions, voice input, and a "Make it simpler" button.
- **Guided Practice Mode** with a step-by-step wizard, progress indicator, and celebratory completion screen.
- **Voice Input & Read-aloud** (Web Speech API) with graceful fallback when not supported.
- **Accessibility Toolbar** for text size, contrast, voice, and reduced motion -- preferences persist locally.
- **Safety Tips Library** with category filters, search, expandable articles, bookmarks, and read aloud.
- **History** of saved scam checks and tutor sessions, viewable in a side drawer.
- **Guided Demo** for hackathon judges and senior-center onboarding (auto-play with voice narration).

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** primitives + **Lucide** icons
- **Zustand** for client state
- **Prisma ORM** + **SQLite** (single-file database)
- **Zod** request validation
- **Web Speech API** for voice input/read-aloud
- **Docker** for one-command deployment

## Getting started (local development)

Requirements: **Node.js 20+** and npm.

```bash
# 1. install dependencies
npm install

# 2. configure env (defaults work out of the box)
cp .env.example .env

# 3. create the SQLite database and seed practice/safety content
npx prisma db push
npm run db:seed

# 4. start the dev server
npm run dev

# Visit http://localhost:3000
```

## Run with Docker

The app is fully self-contained. The Dockerfile installs dependencies, generates the Prisma client, creates the SQLite database, seeds it with content, builds the Next.js app, and runs it.

```bash
docker build -t senior-shield-companion .
docker run -p 3000:3000 senior-shield-companion
```

Then open [http://localhost:3000](http://localhost:3000).

## Mock vs. real AI

By default the app runs in **mock mode** (`AI_MODE=mock`). Scam analysis uses a deterministic heuristic in `src/lib/scam-analysis.ts` and the tutor returns curated, senior-friendly answers from `src/lib/ai.ts`.

To plug in OpenAI, set in `.env`:

```bash
AI_MODE=openai
OPENAI_API_KEY=sk-...
```

The app keeps the deterministic heuristic as a safety net, so it always returns a useful answer even if the API is unreachable.

## Project structure

```
src/
  app/             Next.js App Router pages and API route handlers
  components/      UI primitives (shadcn/ui) and feature components
  hooks/           Accessibility, voice, history hooks
  lib/             Database, AI, scam heuristics, content, utils
  styles/          Global Tailwind CSS and theme tokens
  types/           Shared TypeScript types
prisma/
  schema.prisma    SQLite schema for all models
  seed.ts          Seeds practice scenarios and safety tips
public/
  logo.svg
  demo-scam-message.txt
  demo-screenshot.svg
```

## API endpoints

| Method | Path                       | Description                                   |
| ------ | -------------------------- | --------------------------------------------- |
| POST   | `/api/analyze-scam`        | Analyze a message and return risk + flags     |
| POST   | `/api/tutor`               | Plain-language tutor response                 |
| GET    | `/api/practice-scenarios`  | Curated practice scenarios                    |
| GET    | `/api/safety-tips`         | Safety tips with optional `category`/`search` |
| GET    | `/api/history`             | List saved checks/sessions                    |
| POST   | `/api/history`             | Save a check or session                       |
| DELETE | `/api/history?id=...`      | Delete a saved item                           |
| GET    | `/api/settings`            | Read accessibility settings                   |
| POST   | `/api/settings`            | Save accessibility settings                   |

## Accessibility

- Minimum **48px** primary buttons, generous spacing, and focus rings everywhere.
- Four text-size levels persist across reloads.
- High contrast mode swaps to a near-black background with bright text.
- Reduced-motion mode strips animations and transitions.
- Voice input/output through the Web Speech API; the app stays fully usable without a microphone.

## Credits

Built with care for hackathon presentation by **Aryan Choudhary** ([aryancta@gmail.com](mailto:aryancta@gmail.com)).
