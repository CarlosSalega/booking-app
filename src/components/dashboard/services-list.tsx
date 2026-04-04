"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Clock, Loader2 } from "lucide-react";
import {
  createServiceDashboardAction,
  updateServiceAction,
  deleteServiceAction,
} from "@/app/(dashboard)/dashboard/actions";

interface Service {
  id: string;
  name: string;
  description: string | null;
  durationMinutes: number;
  price: number;
  requiresDeposit: boolean;
  depositAmount: number | null;
}

export function ServicesList({ services }: { services: Service[] }) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);

    let result;
    if (editingService) {
      result = await updateServiceAction(editingService.id, formData);
    } else {
      result = await createServiceDashboardAction(formData);
    }

    setLoading(false);
    if (result.error) {
      setError(result.error);
      return;
    }

    setDialogOpen(false);
    setEditingService(null);
    router.refresh();
  }

  async function handleDelete(serviceId: string) {
    await deleteServiceAction(serviceId);
    router.refresh();
  }

  function openCreate() {
    setEditingService(null);
    setError(null);
    setDialogOpen(true);
  }

  function openEdit(service: Service) {
    setEditingService(service);
    setError(null);
    setDialogOpen(true);
  }

  return (
    <>
      <div className="flex justify-end">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate} className="gap-2">
              <Plus className="size-4" />
              Nuevo servicio
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-foreground">
                {editingService ? "Editar servicio" : "Nuevo servicio"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  defaultValue={editingService?.name ?? ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">{"Descripcion"}</Label>
                <Input
                  id="description"
                  name="description"
                  defaultValue={editingService?.description ?? ""}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="durationMinutes">{"Duracion (min)"}</Label>
                  <Input
                    id="durationMinutes"
                    name="durationMinutes"
                    type="number"
                    required
                    min={15}
                    defaultValue={editingService?.durationMinutes ?? 30}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Precio</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="1"
                    required
                    min={0}
                    defaultValue={editingService?.price ?? 0}
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="requiresDeposit"
                  name="requiresDeposit"
                  defaultChecked={editingService?.requiresDeposit ?? false}
                />
                <Label htmlFor="requiresDeposit">{"Requiere seña"}</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="depositAmount">{"Monto seña"}</Label>
                <Input
                  id="depositAmount"
                  name="depositAmount"
                  type="number"
                  min={0}
                  defaultValue={editingService?.depositAmount ?? ""}
                />
              </div>
              {error && <p className="text-destructive text-sm">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading && <Loader2 className="mr-2 size-4 animate-spin" />}
                {editingService ? "Guardar cambios" : "Crear servicio"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {services.length === 0 ? (
        <Card className="border-border border">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              {"No tenes servicios todavia. Crea tu primero!"}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {services.map((service) => (
            <Card key={service.id} className="border-border border">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <h3 className="text-card-foreground font-medium">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="text-muted-foreground mt-1 text-sm">
                      {service.description}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-3">
                    <Badge variant="secondary" className="gap-1">
                      <Clock className="size-3" />
                      {service.durationMinutes} min
                    </Badge>
                    <Badge variant="outline">
                      ${service.price.toLocaleString()}
                    </Badge>
                    {service.requiresDeposit && (
                      <Badge variant="outline">
                        {"seña: $"}
                        {service.depositAmount ?? 0}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => openEdit(service)}>
                    <Pencil className="size-4" />
                    <span className="sr-only">Editar</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleDelete(service.id)}
                  >
                    <Trash2 className="text-destructive size-4" />
                    <span className="sr-only">Eliminar</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
