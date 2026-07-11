import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth";

// Auth lives in cookies, so these pages can never be statically prerendered.
export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="min-h-screen">
      <SiteHeader userEmail={user.email ?? null} />
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
    </div>
  );
}
