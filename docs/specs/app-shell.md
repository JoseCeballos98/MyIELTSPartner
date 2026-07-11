# App Shell & Navigation — Spec

## Goal
Establish the foundational, navigable app shell — authentication, top-level
layout, and dashboard — that every section module (Writing, Reading,
Listening, Speaking) plugs into. This is infrastructure, not a build-order
module; Writing is still the first module built *inside* this shell.

## Scope
- Next.js 15 project scaffold (App Router, TypeScript strict, Tailwind) if not
  already initialized
- Supabase Auth: sign up, sign in, sign out, cookie-based session handling
  (never localStorage, per CLAUDE.md)
- Top-level layout: header + nav linking to Dashboard, Writing, Reading,
  Listening, Speaking
- Reading, Listening, Speaking nav items rendered visibly disabled
  ("Coming soon") — routes not built yet
- Dashboard page: empty-state per-criterion band display, OCEAN-questionnaire
  prompt if not completed, CTA into Writing
- Folder structure per CLAUDE.md: `app/(auth)`, `app/dashboard`,
  `app/(modules)/writing` (stub), `/reading`, `/listening`, `/speaking`
  (stub "coming soon" routes)
- Drizzle schema + initial migration for the core tables from
  ARCHITECTURE.md (users via Supabase auth, ocean_profiles, study_plans,
  test_sessions, section_attempts, criterion_scores, generated_tests,
  calibration_exemplars) — schema only, no business logic yet
- Protected-route wrapper (unauthenticated users redirect to sign-in)

## Out of scope
- Writing editor UI/logic (separate spec: docs/specs/writing-editor.md)
- OCEAN questionnaire content and scoring logic (separate spec)
- Reading/Listening/Speaking module UI
- Any AI/grading calls
- Billing/subscription flow
- Marketing copy (Cowork can draft it; Claude Code just needs a placeholder route)

## Data model changes
None beyond initial creation of the core tables already defined in
ARCHITECTURE.md. No new tables, no schema changes.

## API surface
- No custom REST/RPC endpoints yet — auth handled via Supabase SDK/session
- One server action: `getDashboardData(userId)` — returns a placeholder
  shape for now (band estimates null, OCEAN status, study plan status)

## UI behavior
- `/` — minimal landing page: app name, one-line pitch, Sign in / Get
  started buttons (placeholder copy)
- `/sign-in`, `/sign-up` — Supabase-backed, custom-styled forms (not the
  prebuilt Supabase Auth UI widget, so it matches the app's look from day one)
- `/dashboard` (protected) — nav shell + empty-state cards: "Band estimate:
  not yet available," OCEAN completion prompt if missing, "Start Writing
  Task" CTA
- Nav: Dashboard, Writing (enabled), Reading / Listening / Speaking
  (disabled, tooltip "Coming soon")
- Sign-out available from nav

## Acceptance criteria
- `npm run dev` boots; `/` renders without auth
- Sign up → sign in → session persists across refresh (cookie, not
  localStorage) → sign out works
- Unauthenticated access to any protected route redirects to `/sign-in`
- `/dashboard` renders shell + empty states with no console errors
- Reading/Listening/Speaking nav items are visibly disabled and not navigable
- `npx drizzle-kit push` applies the core schema cleanly
- `npm run lint && npm run test` pass
- No `process.env` usage in any client component (keys stay server-side)

## Open questions
1. Landing page: real placeholder now, or redirect `/` straight to
   `/sign-in` for MVP and defer marketing copy?
2. Mobile: desktop-first with responsive breakpoints, or mobile-first
   (candidates may write essays on laptop but check Dashboard on phone)?
3. Auth UI: confirmed custom-styled forms over Supabase's prebuilt widget —
   flag if you'd rather move faster with the widget now and restyle later.
4. Has `docs/specs/writing-editor.md` been written yet? If not, that's the
   next spec after this one ships.
