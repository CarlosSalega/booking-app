import { filterExpiredSlots, Slot } from "./filter-expired-slots";
import { describe, expect, it } from "vitest";

function makeSlot(startTime: string, available = true): Slot {
  return { startTime, endTime: startTime, available };
}

describe("filterExpiredSlots", () => {
  const FUTURE = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // +1h
  const PAST = new Date(Date.now() - 60 * 60 * 1000).toISOString(); // -1h

  it("removes unavailable slots regardless of date", () => {
    const slots = [makeSlot(FUTURE, false)];
    expect(filterExpiredSlots(slots, new Date())).toHaveLength(0);
  });

  it("removes past slots when date is today", () => {
    const slots = [makeSlot(PAST), makeSlot(FUTURE)];
    const result = filterExpiredSlots(slots, new Date());
    expect(result).toHaveLength(1);
    expect(result[0].startTime).toBe(FUTURE);
  });

  it("keeps past slots when date is not today", () => {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const slots = [makeSlot(PAST), makeSlot(FUTURE)];
    // For a future date, past-looking times are still valid (e.g. 09:00 on tomorrow)
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const result = filterExpiredSlots(slots, tomorrow);
    expect(result).toHaveLength(2);
  });

  it("returns empty array when all slots are unavailable", () => {
    const slots = [makeSlot(FUTURE, false), makeSlot(PAST, false)];
    expect(filterExpiredSlots(slots, new Date())).toHaveLength(0);
  });

  it("returns empty array for empty input", () => {
    expect(filterExpiredSlots([], new Date())).toHaveLength(0);
  });
});
