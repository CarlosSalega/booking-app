import { getCurrentUser } from "@/lib/auth/session";
import { getBookingsForTenant } from "@/lib/bookings";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingActions } from "@/components/dashboard";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const TABLE_HEADERS = [
  { label: "Paciente", align: "text-left" },
  { label: "Servicio", align: "text-left" },
  { label: "Fecha", align: "text-left" },
  { label: "Hora", align: "text-left" },
  { label: "Estado", align: "text-left" },
  { label: "Acciones", align: "text-right" },
];

const statusLabels: Record<string, string> = {
  CONFIRMED: "Confirmado",
  PENDING_PAYMENT: "Pendiente",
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

export default async function BookingsPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const bookings = await getBookingsForTenant(tenantUser.tenantId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Turnos</h1>
        <p className="text-muted-foreground mt-1">
          {"Gestiona todos los turnos de tu agenda"}
        </p>
      </div>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            Todos los turnos
          </CardTitle>
        </CardHeader>
        <CardContent>
          {bookings.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              {"No hay turnos registrados todavia."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-border border-b">
                    {TABLE_HEADERS.map(({ label, align }) => (
                      <th
                        key={label}
                        className={`text-muted-foreground pb-3 ${align} font-medium`}
                      >
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="border-border border-b last:border-0"
                    >
                      <td className="text-foreground py-3">
                        {booking.user.name} {booking.user.lastName}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {booking.service.name}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {format(booking.startTime, "d MMM yyyy", {
                          locale: es,
                        })}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {format(booking.startTime, "HH:mm")}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={statusVariant[booking.status] ?? "secondary"}
                        >
                          {statusLabels[booking.status] ?? booking.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-right">
                        {(booking.status === "CONFIRMED" ||
                          booking.status === "PENDING_PAYMENT") && (
                          <BookingActions bookingId={booking.id} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
