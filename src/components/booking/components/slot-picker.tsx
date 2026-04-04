"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import { Slot } from "../utils/filter-expired-slots";

interface SlotPickerProps {
  slots: Slot[];
  loading: boolean;
  error: string | null;
  selectedDate: Date | undefined;
  selectedSlot: Slot | null;
  onSelect: (slot: Slot) => void;
}

export function SlotPicker({
  slots,
  loading,
  error,
  selectedDate,
  selectedSlot,
  onSelect,
}: SlotPickerProps) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="text-primary size-6 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <p className="text-destructive py-8 text-center text-sm">{error}</p>;
  }

  if (!selectedDate) {
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">
        Seleccioná una fecha
      </p>
    );
  }

  if (slots.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">
        No hay horarios disponibles para este dia.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      {slots.map((slot) => (
        <Button
          key={slot.startTime}
          variant={
            selectedSlot?.startTime === slot.startTime ? "default" : "outline"
          }
          size="sm"
          onClick={() => onSelect(slot)}
        >
          {format(new Date(slot.startTime), "HH:mm")}
        </Button>
      ))}
    </div>
  );
}
