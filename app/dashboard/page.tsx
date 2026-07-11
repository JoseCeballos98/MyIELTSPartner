import Link from "next/link";
import type { Metadata } from "next";

import { getDashboardData } from "@/app/dashboard/actions";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Dashboard — MyIELTS Partner",
};

export default async function DashboardPage() {
  const user = await requireUser();
  const data = await getDashboardData(user.id);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Your progress across every IELTS Writing criterion.
        </p>
      </div>

      {!data.oceanCompleted ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900/60 dark:bg-amber-950/30">
          <h2 className="font-semibold text-amber-900 dark:text-amber-200">
            Tell us how you learn
          </h2>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
            Complete the OCEAN personality questionnaire so we can tailor your
            study plan to how you actually work.
          </p>
          <button
            type="button"
            disabled
            title="Coming soon"
            className="mt-4 cursor-not-allowed rounded-lg border border-amber-300 px-4 py-2 text-sm font-medium text-amber-700 opacity-70 dark:border-amber-800 dark:text-amber-300"
          >
            Questionnaire available soon
          </button>
        </section>
      ) : null}

      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Band estimates</h2>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            Overall:{" "}
            <strong className="text-zinc-900 dark:text-zinc-100">
              {data.overallBand ?? "—"}
            </strong>
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.criterionBands.map(({ criterion, band }) => (
            <div
              key={criterion}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {criterion}
              </p>
              <p className="mt-2 text-3xl font-bold tabular-nums">
                {band ?? "—"}
              </p>
              <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                {band === null ? "Not yet available" : "Latest estimate"}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
          Complete a scored writing task to see your first band estimates.
        </p>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">Ready to practise?</h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Start a writing task and get criterion-by-criterion feedback.
              <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-500">
                Study plan: {data.studyPlanStatus === "not_created" ? "not created yet" : data.studyPlanStatus}
              </span>
            </p>
          </div>
          <Link
            href="/writing"
            className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Start Writing Task
          </Link>
        </div>
      </section>
    </div>
  );
}
