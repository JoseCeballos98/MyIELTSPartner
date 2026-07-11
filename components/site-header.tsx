import Link from "next/link";

import { signOut } from "@/app/(auth)/actions";
import { NAV_ITEMS } from "@/lib/nav";

type SiteHeaderProps = {
  userEmail: string | null;
};

export function SiteHeader({ userEmail }: SiteHeaderProps) {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4">
        <Link href="/dashboard" className="text-sm font-bold tracking-tight">
          MyIELTS Partner
        </Link>

        <nav aria-label="Primary" className="flex flex-1 items-center gap-1">
          {NAV_ITEMS.map((item) =>
            item.enabled ? (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ) : (
              <span
                key={item.href}
                aria-disabled="true"
                title="Coming soon"
                className="cursor-not-allowed rounded-md px-3 py-1.5 text-sm text-zinc-400 dark:text-zinc-600"
              >
                {item.label}
                <span className="ml-1.5 rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:bg-zinc-900 dark:text-zinc-600">
                  soon
                </span>
              </span>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          {userEmail ? (
            <span className="hidden text-xs text-zinc-500 sm:inline dark:text-zinc-400">
              {userEmail}
            </span>
          ) : null}
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
