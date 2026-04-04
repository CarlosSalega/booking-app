import { notFound } from "next/navigation";
import { getTenantBySlug } from "@/lib/tenants";
import { BookingFlow } from "@/components/booking";
import { getCachedServices, getCachedAvailability } from "@/lib/cache/queries";

export default async function TenantBookingPage({
  params,
}: {
  params: { tenantSlug: string };
}) {
  const { tenantSlug } = await params;
  const tenant = await getTenantBySlug(tenantSlug);

  if (!tenant) {
    notFound();
  }

  const [services, availability] = await Promise.all([
    getCachedServices(tenant.id),
    getCachedAvailability(tenant.id),
  ]);

  //throw new Error("Error de prueba");

  return (
    <div className="bg-muted/30 min-h-screen">
      <div
        className="bg-primary/10 relative h-40"
        style={
          tenant.bannerUrl
            ? {
                backgroundImage: `url(${tenant.bannerUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {tenant.logoUrl && (
          <div className="absolute -bottom-10 left-6">
            <img
              src={tenant.logoUrl}
              alt={`Logo de ${tenant.name}`}
              className="border-background bg-background size-20 rounded-xl border-4 object-cover"
            />
          </div>
        )}
      </div>

      <div className="mx-auto max-w-3xl px-6 pt-14 pb-16">
        <h1 className="text-foreground text-2xl font-bold">{tenant.name}</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          {"Reserva tu turno online"}
        </p>

        <div className="mt-8">
          <BookingFlow
            tenant={{
              id: tenant.id,
              slug: tenant.slug,
              name: tenant.name,
              primaryColor: tenant.primaryColor,
            }}
            services={services}
            availability={availability}
          />
        </div>
      </div>
    </div>
  );
}
