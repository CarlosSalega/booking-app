import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Users, CreditCard, Clock } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

async function getDashboardData(tenantId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [
    totalBookings,
    todayBookings,
    totalPatients,
    pendingPayments,
    upcomingBookings,
  ] = await Promise.all([
    prisma.booking.count({ where: { tenantId } }),
    prisma.booking.count({
      where: { tenantId, startTime: { gte: today, lt: tomorrow } },
    }),
    prisma.booking.groupBy({
      by: ["userId"],
      where: { tenantId },
    }),
    prisma.payment.count({
      where: {
        booking: { tenantId },
        status: "INITIATED",
      },
    }),
    prisma.booking.findMany({
      where: {
        tenantId,
        startTime: { gte: new Date() },
        status: { in: ["CONFIRMED", "PENDING_PAYMENT"] },
      },
      include: {
        service: true,
        user: { select: { name: true, lastName: true, email: true } },
      },
      orderBy: { startTime: "asc" },
      take: 5,
    }),
  ]);

  return {
    totalBookings,
    todayBookings,
    totalPatients: totalPatients.length,
    pendingPayments,
    upcomingBookings,
  };
}

const statusLabels: Record<string, string> = {
  CONFIRMED: "Confirmado",
  PENDING_PAYMENT: "Pendiente de pago",
  CANCELLED: "Cancelado",
  NO_SHOW: "No asistio",
  EXPIRED: "Expirado",
};

const statusVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  CONFIRMED: "default",
  PENDING_PAYMENT: "outline",
  CANCELLED: "destructive",
  NO_SHOW: "secondary",
  EXPIRED: "secondary",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const data = await getDashboardData(tenantUser.tenantId);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Panel</h1>
        <p className="text-muted-foreground mt-1">
          Resumen de tu agenda y turnos
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border border">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
              <CalendarDays className="text-primary size-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Total turnos</p>
              <p className="text-card-foreground text-2xl font-bold">
                {data.totalBookings}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border border">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/10 flex size-10 items-center justify-center rounded-lg">
              <Clock className="text-primary size-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Turnos hoy</p>
              <p className="text-card-foreground text-2xl font-bold">
                {data.todayBookings}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border border">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/10 flex size-10 items-center justify-center rounded-lg">
              <Users className="text-primary size-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Pacientes</p>
              <p className="text-card-foreground text-2xl font-bold">
                {data.totalPatients}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border border">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="bg-primary/10 flex size-10 items-center justify-center rounded-lg">
              <CreditCard className="text-primary size-5" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Pagos pendientes</p>
              <p className="text-card-foreground text-2xl font-bold">
                {data.pendingPayments}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            {"Proximos turnos"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.upcomingBookings.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              {"No hay turnos proximos."}
            </p>
          ) : (
            <div className="space-y-3">
              {data.upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border-border flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-muted-foreground text-xs uppercase">
                        {format(booking.startTime, "MMM", { locale: es })}
                      </p>
                      <p className="text-foreground text-lg font-bold">
                        {format(booking.startTime, "d")}
                      </p>
                    </div>
                    <div>
                      <p className="text-foreground font-medium">
                        {booking.user.name} {booking.user.lastName}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {booking.service.name} -{" "}
                        {format(booking.startTime, "HH:mm")}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusVariant[booking.status] ?? "secondary"}>
                    {statusLabels[booking.status] ?? booking.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
