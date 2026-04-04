import { bookingReducer, initialState, Service } from "./booking-reducer";
import { Slot } from "./utils/filter-expired-slots";
import { describe, expect, it } from "vitest";

const mockService: Service = {
  id: "svc-1",
  name: "Consulta",
  description: null,
  durationMinutes: 30,
  price: 5000,
  requiresDeposit: false,
  depositAmount: null,
};

const mockSlot: Slot = {
  startTime: "2026-03-01T10:00:00Z",
  endTime: "2026-03-01T10:30:00Z",
  available: true,
};

describe("bookingReducer", () => {
  it("SELECT_SERVICE sets the service", () => {
    const state = bookingReducer(initialState, {
      type: "SELECT_SERVICE",
      service: mockService,
    });
    expect(state.selectedService).toEqual(mockService);
  });

  it("GO_TO_STEP changes the step", () => {
    const state = bookingReducer(initialState, { type: "GO_TO_STEP", step: 2 });
    expect(state.step).toBe(2);
  });

  it("SELECT_DATE sets the date and resets selectedSlot", () => {
    const withSlot = bookingReducer(initialState, {
      type: "SELECT_SLOT",
      slot: mockSlot,
    });
    const date = new Date("2026-03-01");
    const state = bookingReducer(withSlot, { type: "SELECT_DATE", date });
    expect(state.selectedDate).toEqual(date);
    expect(state.selectedSlot).toBeNull();
  });

  it("SELECT_SLOT sets the slot", () => {
    const state = bookingReducer(initialState, {
      type: "SELECT_SLOT",
      slot: mockSlot,
    });
    expect(state.selectedSlot).toEqual(mockSlot);
  });

  it("SUBMIT_START sets submitting true and clears error", () => {
    const withError = bookingReducer(initialState, {
      type: "SUBMIT_ERROR",
      error: "algo falló",
    });
    const state = bookingReducer(withError, { type: "SUBMIT_START" });
    expect(state.submitting).toBe(true);
    expect(state.submitError).toBeNull();
  });

  it("SUBMIT_ERROR sets error and stops submitting", () => {
    const state = bookingReducer(initialState, {
      type: "SUBMIT_ERROR",
      error: "Error de red",
    });
    expect(state.submitting).toBe(false);
    expect(state.submitError).toBe("Error de red");
  });

  it("SUBMIT_SUCCESS marks booking complete", () => {
    const state = bookingReducer(initialState, { type: "SUBMIT_SUCCESS" });
    expect(state.bookingComplete).toBe(true);
    expect(state.submitting).toBe(false);
  });
});
