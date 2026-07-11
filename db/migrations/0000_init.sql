CREATE TYPE "public"."section_attempt_status" AS ENUM('in_progress', 'submitted', 'scored');--> statement-breakpoint
CREATE TYPE "public"."section" AS ENUM('writing', 'reading', 'listening', 'speaking');--> statement-breakpoint
CREATE TYPE "public"."study_plan_status" AS ENUM('active', 'archived');--> statement-breakpoint
CREATE TYPE "public"."test_session_status" AS ENUM('in_progress', 'completed', 'abandoned');--> statement-breakpoint
CREATE TABLE "calibration_exemplars" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"section" "section" NOT NULL,
	"band" numeric(2, 1) NOT NULL,
	"criterion_scores" jsonb,
	"content" jsonb NOT NULL,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "criterion_scores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"attempt_id" uuid NOT NULL,
	"criterion" text NOT NULL,
	"band" numeric(2, 1) NOT NULL,
	"feedback" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "generated_tests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"section" "section" NOT NULL,
	"content" jsonb NOT NULL,
	"difficulty_band" numeric(2, 1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ocean_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"openness" smallint NOT NULL,
	"conscientiousness" smallint NOT NULL,
	"extraversion" smallint NOT NULL,
	"agreeableness" smallint NOT NULL,
	"neuroticism" smallint NOT NULL,
	"responses" jsonb,
	"completed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "ocean_profiles_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "section_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"section" "section" NOT NULL,
	"generated_test_id" uuid,
	"status" "section_attempt_status" DEFAULT 'in_progress' NOT NULL,
	"response" jsonb,
	"audio_path" text,
	"band_estimate" numeric(2, 1),
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "study_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" "study_plan_status" DEFAULT 'active' NOT NULL,
	"target_band" numeric(2, 1),
	"exam_date" timestamp with time zone,
	"plan" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "test_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" "test_session_status" DEFAULT 'in_progress' NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"completed_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "criterion_scores" ADD CONSTRAINT "criterion_scores_attempt_id_section_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."section_attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "section_attempts" ADD CONSTRAINT "section_attempts_session_id_test_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."test_sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "section_attempts" ADD CONSTRAINT "section_attempts_generated_test_id_generated_tests_id_fk" FOREIGN KEY ("generated_test_id") REFERENCES "public"."generated_tests"("id") ON DELETE no action ON UPDATE no action;