import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import { getBookingsForUser } from "@/lib/bookings";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

const statusLabels: Record<string, string> = {
  CONFIRMED: "Confirmado",
  PENDING_PAYMENT: "Pendiente de pago",
  CANCELLED: "Cancelado",
  NO_SHOW: "No asistió",
  EXPIRED: "Expiró",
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

export default async function MisTurnosPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const bookings = await getBookingsForUser(user.id);

  return (
    <div className="bg-muted/30 min-h-screen">
      <header className="border-border bg-background border-b">
        <div className="mx-auto flex max-w-4xl items-center gap-4 px-6 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="size-4" />
              Inicio
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Calendar className="text-primary size-5" />
            <span className="text-foreground font-bold">Booking App</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-8">
        <h1 className="text-foreground text-2xl font-bold">Mis turnos</h1>
        <p className="text-muted-foreground mt-1">
          {"Hola, "}
          {user.name}. {"Estos son tus turnos."}
        </p>

        <div className="mt-8 space-y-4">
          {bookings.length === 0 ? (
            <Card className="border-border border">
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">
                  {"No tenes turnos reservados todavia."}
                </p>
              </CardContent>
            </Card>
          ) : (
            bookings.map((booking) => (
              <Card key={booking.id} className="border-border border">
                <CardContent className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 flex size-12 flex-col items-center justify-center rounded-lg text-center">
                      <p className="text-primary text-xs uppercase">
                        {format(booking.startTime, "MMM", { locale: es })}
                      </p>
                      <p className="text-primary text-lg leading-none font-bold">
                        {format(booking.startTime, "d")}
                      </p>
                    </div>
                    <div>
                      <p className="text-card-foreground font-medium">
                        {booking.service.name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {booking.tenant.name} -{" "}
                        {format(booking.startTime, "HH:mm")}
                      </p>
                    </div>
                  </div>
                  <Badge variant={statusVariant[booking.status] ?? "secondary"}>
                    {statusLabels[booking.status] ?? booking.status}
                  </Badge>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
