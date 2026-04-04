export interface Slot {
  startTime: string;
  endTime: string;
  available: boolean;
}

export function filterExpiredSlots(slots: Slot[], date: Date): Slot[] {
  const now = new Date();
  const isToday = now.toDateString() === date.toDateString();

  return slots.filter((slot) => {
    if (!slot.available) return false;
    if (isToday) return new Date(slot.startTime) > now;
    return true;
  });
}
