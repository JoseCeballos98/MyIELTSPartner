import Link from "next/link";
import type { Metadata } from "next";

import { signIn } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Sign in — MyIELTS Partner",
};

export default function SignInPage() {
  return (
    <>
      <h1 className="mb-1 text-lg font-semibold">Welcome back</h1>
      <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
        Sign in to continue your IELTS preparation.
      </p>
      <AuthForm
        action={signIn}
        submitLabel="Sign in"
        autoCompletePassword="current-password"
      />
      <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
        No account yet?{" "}
        <Link
          href="/sign-up"
          className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          Get started
        </Link>
      </p>
    </>
  );
}
