import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { DashboardSidebar } from "@/components/dashboard";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (!user.tenantUsers || user.tenantUsers.length === 0) {
    redirect("/onboarding");
  }

  const tenantUser = user.tenantUsers[0];

  return (
    <div className="bg-background flex min-h-screen">
      <DashboardSidebar
        user={{
          name: user.name ?? "",
          email: user.email ?? "",
        }}
        tenant={{
          name: tenantUser.tenant.name,
          slug: tenantUser.tenant.slug,
        }}
      />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
