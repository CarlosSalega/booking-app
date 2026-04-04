import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { SettingsForm } from "@/components/dashboard";

export default async function SettingsPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const tenant = await prisma.tenant.findUnique({
    where: { id: tenantUser.tenantId },
  });

  if (!tenant) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">
          {"Configuracion"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {"Personaliza tu pagina publica y opciones de pago"}
        </p>
      </div>

      <SettingsForm
        tenant={{
          slug: tenant.slug,
          logoUrl: tenant.logoUrl ?? "",
          bannerUrl: tenant.bannerUrl ?? "",
          primaryColor: tenant.primaryColor ?? "#0d9488",
          secondaryColor: tenant.secondaryColor ?? "#f0fdfa",
          requiresDeposit: tenant.requiresDeposit,
        }}
      />
    </div>
  );
}
