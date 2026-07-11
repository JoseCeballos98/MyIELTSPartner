import Link from "next/link";
import type { Metadata } from "next";

import { signUp } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Get started — MyIELTS Partner",
};

export default function SignUpPage() {
  return (
    <>
      <h1 className="mb-1 text-lg font-semibold">Create your account</h1>
      <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
        Personalised IELTS practice starts here.
      </p>
      <AuthForm
        action={signUp}
        submitLabel="Create account"
        autoCompletePassword="new-password"
      />
      <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-zinc-900 underline underline-offset-4 dark:text-zinc-100"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
