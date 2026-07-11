import {
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  smallint,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

// Users live in Supabase's managed `auth.users` table; every `userId`
// column below stores that user's UUID. FKs into the auth schema are
// intentionally omitted — Supabase discourages cross-schema constraints.

export const sectionEnum = pgEnum("section", [
  "writing",
  "reading",
  "listening",
  "speaking",
]);

export const testSessionStatusEnum = pgEnum("test_session_status", [
  "in_progress",
  "completed",
  "abandoned",
]);

export const sectionAttemptStatusEnum = pgEnum("section_attempt_status", [
  "in_progress",
  "submitted",
  "scored",
]);

export const studyPlanStatusEnum = pgEnum("study_plan_status", [
  "active",
  "archived",
]);

/** One row per user: Big Five questionnaire results (0–100 per trait). */
export const oceanProfiles = pgTable("ocean_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().unique(),
  openness: smallint("openness").notNull(),
  conscientiousness: smallint("conscientiousness").notNull(),
  extraversion: smallint("extraversion").notNull(),
  agreeableness: smallint("agreeableness").notNull(),
  neuroticism: smallint("neuroticism").notNull(),
  responses: jsonb("responses"),
  completedAt: timestamp("completed_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const studyPlans = pgTable("study_plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull(),
  status: studyPlanStatusEnum("status").notNull().default("active"),
  targetBand: numeric("target_band", { precision: 2, scale: 1 }),
  examDate: timestamp("exam_date", { withTimezone: true }),
  plan: jsonb("plan").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** AI-generated test content, reusable across attempts. */
export const generatedTests = pgTable("generated_tests", {
  id: uuid("id").defaultRandom().primaryKey(),
  section: sectionEnum("section").notNull(),
  content: jsonb("content").notNull(),
  difficultyBand: numeric("difficulty_band", { precision: 2, scale: 1 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** A sitting: one or more section attempts taken together. */
export const testSessions = pgTable("test_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull(),
  status: testSessionStatusEnum("status").notNull().default("in_progress"),
  startedAt: timestamp("started_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export const sectionAttempts = pgTable("section_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id")
    .notNull()
    .references(() => testSessions.id, { onDelete: "cascade" }),
  userId: uuid("user_id").notNull(),
  section: sectionEnum("section").notNull(),
  generatedTestId: uuid("generated_test_id").references(
    () => generatedTests.id,
  ),
  status: sectionAttemptStatusEnum("status").notNull().default("in_progress"),
  response: jsonb("response"),
  audioPath: text("audio_path"),
  bandEstimate: numeric("band_estimate", { precision: 2, scale: 1 }),
  startedAt: timestamp("started_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

/** Per-criterion grading output for a section attempt. */
export const criterionScores = pgTable("criterion_scores", {
  id: uuid("id").defaultRandom().primaryKey(),
  attemptId: uuid("attempt_id")
    .notNull()
    .references(() => sectionAttempts.id, { onDelete: "cascade" }),
  criterion: text("criterion").notNull(),
  band: numeric("band", { precision: 2, scale: 1 }).notNull(),
  feedback: text("feedback"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/**
 * Graded essays/transcripts injected as few-shot exemplars into grading
 * prompts (no fine-tuning — see ARCHITECTURE.md).
 */
export const calibrationExemplars = pgTable("calibration_exemplars", {
  id: uuid("id").defaultRandom().primaryKey(),
  section: sectionEnum("section").notNull(),
  band: numeric("band", { precision: 2, scale: 1 }).notNull(),
  criterionScores: jsonb("criterion_scores"),
  content: jsonb("content").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
