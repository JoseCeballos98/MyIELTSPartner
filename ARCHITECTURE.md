# MyIELTSPartner — Architecture

## Overview
AI-powered IELTS preparation web app covering all four test sections (Writing, Reading, Listening, Speaking) with per-criterion band estimation, honest rubric-anchored feedback, and an OCEAN-personalized study plan.

## Stack

| Layer | Choice | Rationale |
|---|---|---|
| Full-stack framework | Next.js 15 (App Router) + TypeScript | Single repo/deploy, best agentic-coding support, Vercel AI SDK for streaming |
| Database | PostgreSQL (Supabase) | SQL skills transfer, built-in auth + object storage + RLS |
| ORM | Drizzle | Type-safe, lightweight, agent-friendly |
| Language AI | Claude API (claude-sonnet-4-6) | Content generation, grading, feedback, study plans |
| Speech assessment | Azure AI Speech | Phoneme/word-level pronunciation scoring + speech-to-text |
| Text-to-speech | Azure TTS | Multi-accent voices (en-GB, en-AU, en-IN, en-US) for Listening |
| Hosting | Vercel + Supabase cloud | Zero-ops MVP deployment |

## Core principle: no model training
No fine-tuning. Grading calibration uses **few-shot prompting with exemplars**:
graded essays/transcripts stored in `calibration_exemplars`, retrieved and injected
into grading prompts alongside official IELTS band descriptors. Cheap, instantly
updatable, more accurate than fine-tuning for rubric alignment.

## Modules (build order)

### 1. Writing (build first)
- Task 1 (report/letter, 150 words, 20 min) and Task 2 (essay, 250 words, 40 min)
- Timed editor with word count, exam-style layout
- Grading: Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy
- Each criterion scored separately with descriptor citations, then overall band

### 2. Reading
- Claude generates full 3-passage academic tests (or single sections) with all question types
- Exam-style GUI: passage left, questions right, timer, answer sheet
- Auto-scored (answers are deterministic); Claude explains mistakes in feedback

### 3. Listening
- Claude generates 4-section scripts + questions; Azure TTS renders audio in varied accents
- Exam-style GUI with audio player matching real test flow (one play only, transfer time)
- Auto-scored; feedback on error patterns (paraphrase traps, distractors)

### 4. Speaking (build last)
- User selects Part 1, Part 2, Part 3, or full mock test
- Browser MediaRecorder captures audio → Azure Speech: transcript + pronunciation scores
- Transcript → Claude: Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy
- Pronunciation band derived from Azure phoneme/word scores
- Combined per-criterion feedback + estimated band

### Cross-cutting: OCEAN profile + study plan
- One-time Big Five questionnaire at first use
- Claude generates study plan from: days available, hours/day, OCEAN profile, current band estimates
- Plan and personality context injected into all feedback prompts

## Data model (core tables)
- `users` — Supabase auth
- `ocean_profiles` — Big Five scores per user
- `study_plans` — generated plans, versioned
- `test_sessions` — a sitting (full mock or single section)
- `section_attempts` — one per section per session; stores content ref, user answers, audio ref
- `criterion_scores` — one row per criterion per attempt (enables progress analytics)
- `generated_tests` — cached generated content (reuse to cut API cost)
- `calibration_exemplars` — graded essays/transcripts with band + criterion scores

## Honest-feedback design (prompt layer)
- System prompts forbid grade inflation; require descriptor citations per criterion
- Grade each criterion independently before computing overall band
- Include 3–5 calibration exemplars bracketing the expected band
- Flag memorized/template phrases (e.g. "yield significant benefits") as examiner-visible

## Security
- All API keys server-side only (env vars); zero AI calls from the browser
- Supabase Auth + row-level security: users read only their own data
- Audio via short-lived signed URLs
- Rate limiting on generation/grading endpoints (real money per call)
- Input caps (essay length, audio duration) before hitting paid APIs
- HTTPS everywhere (default on Vercel)

## Cost controls
- Cache generated tests in `generated_tests`; serve variations before regenerating
- Sonnet-class model for grading; reserve larger models for study-plan generation if needed
- Batch TTS rendering at generation time, store audio, replay from storage

## Legal note
Real Cambridge IELTS materials are copyrighted. The app generates original
IELTS-style content only; graded real materials may inform private calibration
but are never reproduced or distributed in-app.
