import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing — MyIELTS Partner",
};

export default function WritingPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Writing</h1>
      <p className="max-w-prose text-sm text-zinc-500 dark:text-zinc-400">
        The writing editor is on its way. This is where you&apos;ll draft Task 1
        and Task 2 responses and get feedback against each IELTS criterion.
      </p>
      <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-sm text-zinc-400 dark:border-zinc-700 dark:text-zinc-500">
        Writing editor placeholder — see docs/specs/writing-editor.md
      </div>
      <Link
        href="/dashboard"
        className="w-fit rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
