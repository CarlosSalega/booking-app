import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { ServicesList } from "@/components/dashboard";

export default async function ServicesPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const services = await prisma.service.findMany({
    where: { tenantId: tenantUser.tenantId, active: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Servicios</h1>
        <p className="text-muted-foreground mt-1">
          {"Administra los servicios que ofreces"}
        </p>
      </div>

      <ServicesList
        services={services.map((s) => ({
          id: s.id,
          name: s.name,
          description: s.description,
          durationMinutes: s.durationMinutes,
          price: s.price,
          requiresDeposit: s.requiresDeposit,
          depositAmount: s.depositAmount,
        }))}
      />
    </div>
  );
}
