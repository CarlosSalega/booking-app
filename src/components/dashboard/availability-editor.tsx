"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Save } from "lucide-react";
import { saveAvailabilityDashboardAction } from "@/app/(dashboard)/dashboard/actions";

const WEEKDAYS = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miercoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sabado" },
  { value: 0, label: "Domingo" },
];

interface AvailabilityEditorProps {
  initialData: { weekday: number; startTime: string; endTime: string }[];
}

export function AvailabilityEditor({ initialData }: AvailabilityEditorProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const [slots, setSlots] = useState(
    WEEKDAYS.map((weekday) => {
      const existing = initialData.find(
        (availability) => availability.weekday === weekday.value,
      );
      return {
        weekday: weekday.value,
        label: weekday.label,
        enabled: !!existing,
        startTime: existing?.startTime ?? "09:00",
        endTime: existing?.endTime ?? "18:00",
      };
    }),
  );

  async function handleSave() {
    setLoading(true);
    setError(null);
    setSaved(false);

    const enabledSlots = slots
      .filter((slot) => slot.enabled)
      .map(({ weekday, startTime, endTime }) => ({
        weekday,
        startTime,
        endTime,
      }));

    const result = await saveAvailabilityDashboardAction(enabledSlots);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    setSaved(true);
    router.refresh();
  }

  return (
    <Card className="border-border border">
      <CardHeader>
        <CardTitle className="text-card-foreground">
          Horarios semanales
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {slots.map((slot, idx) => (
            <div
              key={slot.weekday}
              className="border-border flex items-center gap-4 rounded-lg border p-3"
            >
              <Switch
                checked={slot.enabled}
                onCheckedChange={(checked) => {
                  setSlots((prevSlot) =>
                    prevSlot.map((slot, index) =>
                      index === idx ? { ...slot, enabled: checked } : slot,
                    ),
                  );
                }}
              />
              <span className="text-foreground w-24 text-sm font-medium">
                {slot.label}
              </span>
              {slot.enabled && (
                <div className="flex items-center gap-2">
                  <Input
                    type="time"
                    className="w-32"
                    value={slot.startTime}
                    onChange={(event) =>
                      setSlots((prevSlot) =>
                        prevSlot.map((slot, index) =>
                          index === idx
                            ? {
                                ...slot,
                                startTime: event.target.value,
                              }
                            : slot,
                        ),
                      )
                    }
                  />
                  <span className="text-muted-foreground">a</span>
                  <Input
                    type="time"
                    className="w-32"
                    value={slot.endTime}
                    onChange={(event) =>
                      setSlots((prevSlot) =>
                        prevSlot.map((slot, index) =>
                          index === idx
                            ? {
                                ...slot,
                                endTime: event.target.value,
                              }
                            : slot,
                        ),
                      )
                    }
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {error && <p className="text-destructive mt-4 text-sm">{error}</p>}
        {saved && (
          <p className="text-primary mt-4 text-sm">
            Disponibilidad guardada correctamente.
          </p>
        )}

        <Button onClick={handleSave} className="mt-6 gap-2" disabled={loading}>
          {loading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          Guardar disponibilidad
        </Button>
      </CardContent>
    </Card>
  );
}
