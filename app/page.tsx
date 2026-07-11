import { redirect } from "next/navigation";

// MVP entry point: the app opens straight into sign-in (signed-in users
// are bounced on to /dashboard by the middleware). The marketing landing
// page is deferred — see docs/specs/app-shell.md, open question 1.
export default function Home() {
  redirect("/sign-in");
}
