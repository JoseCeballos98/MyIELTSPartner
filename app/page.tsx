import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4">
        <span className="text-sm font-bold tracking-tight">
          MyIELTS Partner
        </span>
        <Link
          href="/sign-in"
          className="rounded-md px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          Sign in
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start justify-center gap-6 px-4 pb-24">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
          IELTS preparation that adapts to you.
        </h1>
        <p className="max-w-xl text-lg text-zinc-500 dark:text-zinc-400">
          Practise real tasks, get criterion-level feedback, and follow a study
          plan built around how you learn.
        </p>
        <div className="flex gap-3">
          <Link
            href="/sign-up"
            className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Get started
          </Link>
          <Link
            href="/sign-in"
            className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900"
          >
            Sign in
          </Link>
        </div>
      </main>
    </div>
  );
}
