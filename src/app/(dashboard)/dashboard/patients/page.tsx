"use server";

import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const TABLE_HEADERS = ["Nombre", "Email", "Telefono", "Registro"];

async function getPatients(tenantId: string) {
  const bookings = await prisma.booking.findMany({
    where: { tenantId },
    select: {
      user: {
        select: {
          id: true,
          name: true,
          lastName: true,
          email: true,
          phone: true,
          createdAt: true,
        },
      },
    },
    distinct: ["userId"],
  });

  return bookings.map((b) => b.user);
}

export default async function PatientsPage() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) return null;

  const patients = await getPatients(tenantUser.tenantId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Pacientes</h1>
        <p className="text-muted-foreground mt-1">
          {"Listado de pacientes que reservaron turnos"}
        </p>
      </div>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            Todos los pacientes
            <Badge variant="secondary" className="ml-3">
              {patients.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {patients.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">
              {"No hay pacientes registrados todavia."}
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
                  {patients.map((patient) => (
                    <tr
                      key={patient.id}
                      className="border-border border-b last:border-0"
                    >
                      <td className="text-foreground py-3 font-medium">
                        {patient.name} {patient.lastName}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {patient.email}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {patient.phone ?? "-"}
                      </td>
                      <td className="text-muted-foreground py-3">
                        {format(patient.createdAt, "d MMM yyyy", {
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
