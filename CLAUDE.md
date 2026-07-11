# CLAUDE.md — MyIELTSPartner

## Project
AI-powered IELTS prep web app. Four modules: Writing, Reading, Listening, Speaking.
Per-criterion band estimation, honest rubric-anchored feedback, OCEAN-personalized study plans.
Read ARCHITECTURE.md before making structural decisions.

## Stack
- Next.js 15 (App Router) + TypeScript strict mode
- PostgreSQL via Supabase; Drizzle ORM
- Claude API (claude-sonnet-4-6) for generation/grading — via Vercel AI SDK
- Azure AI Speech (STT + pronunciation assessment), Azure TTS (Listening audio)
- Tailwind CSS

## Commands
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run test` — run tests (Vitest)
- `npx drizzle-kit push` — apply schema changes

## Conventions
- Server components by default; client components only for interactivity (recorder, timers, editors)
- All AI/API calls happen in server routes or server actions — never in client code
- One module per folder: `app/(modules)/writing`, `/reading`, `/listening`, `/speaking`
- Grading prompts live in `lib/prompts/` as versioned TypeScript files, not inline strings
- Every grading response is structured JSON validated with Zod before storage
- Criterion scores are stored per-criterion (`criterion_scores` table), never only as an overall band
- Commits: imperative mood, max 72 chars; work in feature branches, checkpoint before large changes

## Don'ts
- Don't put API keys anywhere in client-side code or NEXT_PUBLIC_ env vars
- Don't fine-tune or propose fine-tuning — grading calibration is few-shot exemplars + band descriptors
- Don't reproduce real Cambridge IELTS content; all test content must be original IELTS-style
- Don't let grading prompts drift toward leniency; honesty requirements in prompts are non-negotiable
- Don't skip rate limiting or input caps on endpoints that call paid APIs
- Don't use localStorage for anything auth- or attempt-related; persist to Postgres

## Build order
Writing → Reading → Listening → Speaking. OCEAN test + study plan ship with Writing.
Do not start Speaking until the other three modules are stable.

## Verification
- After edits: `npm run lint && npm run test` must pass
- Grading logic changes: run the calibration check — grade the sample exemplars in
  `lib/calibration/samples/` and confirm output bands within ±0.5 of their known bands
