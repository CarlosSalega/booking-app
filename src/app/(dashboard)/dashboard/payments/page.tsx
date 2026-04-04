import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const TABLE_HEADERS = ["Paciente", "Servicio", "Monto", "Estado", "Fecha"];

const paymentStatusLabels: Record<string, string> = {
  INITIATED: "Iniciado",
  APPROVED: "Aprobado",
  FAILED: "Fallido",
};

const paymentStatusVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  INITIATED: "outline",
  APPROVED: "default",
  FAILED: "destructive",
};

export default async function PaymentsPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const payments = await prisma.payment.findMany({
    where: {
      booking: { tenantId: tenantUser.tenantId },
    },
    include: {
      booking: {
        include: {
          service: true,
          user: {
            select: { name: true, lastName: true, email: true },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Pagos</h1>
        <p className="text-muted-foreground mt-1">
          {"Historial de pagos y señas"}
        </p>
      </div>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            Historial de pagos
          </CardTitle>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              {"No hay pagos registrados."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-border border-b">
                    {TABLE_HEADERS.map((header) => (
                      <th
                        key={header}
                        className="text-muted-foreground pb-3 text-left font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-border border-b last:border-0"
                    >
                      <td className="text-foreground py-3">
                        {payment.booking.user.name}{" "}
                        {payment.booking.user.lastName}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {payment.booking.service.name}
                      </td>
                      <td className="text-foreground py-3 font-medium">
                        ${(payment.amount / 100).toLocaleString()}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={
                            paymentStatusVariant[payment.status] ?? "secondary"
                          }
                        >
                          {paymentStatusLabels[payment.status] ??
                            payment.status}
                        </Badge>
                      </td>
                      <td className="text-muted-foreground py-3">
                        {format(payment.createdAt, "d MMM yyyy", {
                          locale: es,
                        })}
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
