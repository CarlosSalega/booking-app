import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-2xl font-bold">Equipo</h1>
        <p className="text-muted-foreground mt-1">
          {"Administra los miembros de tu equipo"}
        </p>
      </div>

      <Card className="border-border border">
        <CardHeader>
          <CardTitle className="text-card-foreground">
            Miembros del equipo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center py-12 text-center">
            <div className="bg-muted flex size-14 items-center justify-center rounded-full">
              <Users className="text-muted-foreground size-7" />
            </div>
            <h3 className="text-foreground mt-4 font-medium">
              {"Proximamente"}
            </h3>
            <p className="text-muted-foreground mt-2 max-w-sm text-sm">
              {
                "La gestion de empleados y colaboradores estara disponible pronto. Por ahora, solo el administrador puede gestionar la agenda."
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
