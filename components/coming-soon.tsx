import Link from "next/link";

export function ComingSoon({ section }: { section: string }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-zinc-300 p-10 dark:border-zinc-700">
      <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
        Coming soon
      </span>
      <h1 className="text-2xl font-bold tracking-tight">{section}</h1>
      <p className="max-w-prose text-sm text-zinc-500 dark:text-zinc-400">
        The {section} module isn&apos;t available yet. Writing is where the
        action is right now — head back to the dashboard to get started.
      </p>
      <Link
        href="/dashboard"
        className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
