"use client";

import { useState, useCallback } from "react";
import { getAvailableSlotsAction } from "@/app/[tenantSlug]/actions";
import { filterExpiredSlots, Slot } from "../utils/filter-expired-slots";

interface UseAvailableSlotsReturn {
  slots: Slot[];
  loading: boolean;
  error: string | null;
  fetch: (tenantId: string, serviceId: string, date: Date) => Promise<void>;
  reset: () => void;
}

export function useAvailableSlots(): UseAvailableSlotsReturn {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(
    async (tenantId: string, serviceId: string, date: Date) => {
      setLoading(true);
      setError(null);
      setSlots([]);

      try {
        const raw = await getAvailableSlotsAction(
          tenantId,
          serviceId,
          date.toISOString(),
        );
        setSlots(filterExpiredSlots(raw, date));
      } catch {
        setError("No se pudieron cargar los horarios. Intenta de nuevo.");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setSlots([]);
    setError(null);
    setLoading(false);
  }, []);

  return { slots, loading, error, fetch, reset };
}
