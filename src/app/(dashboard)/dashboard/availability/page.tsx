import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { AvailabilityEditor } from "@/components/dashboard";

export default async function AvailabilityPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const availability = await prisma.availabilityWeekly.findMany({
    where: { tenantId: tenantUser.tenantId },
    orderBy: { weekday: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Disponibilidad</h1>
        <p className="text-muted-foreground mt-1">
          {"Configura los dias y horarios en los que atendes"}
        </p>
      </div>

      <AvailabilityEditor
        initialData={availability.map((a) => ({
          weekday: a.weekday,
          startTime: a.startTime,
          endTime: a.endTime,
        }))}
      />
    </div>
  );
}
