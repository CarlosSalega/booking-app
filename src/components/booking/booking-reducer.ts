import { Slot } from "./utils/filter-expired-slots";

export interface Service {
  id: string;
  name: string;
  description: string | null;
  durationMinutes: number;
  price: number;
  requiresDeposit: boolean;
  depositAmount: number | null;
}

export type Step = 1 | 2 | 3;

export interface BookingState {
  step: Step;
  selectedService: Service | null;
  selectedDate: Date | undefined;
  selectedSlot: Slot | null;
  submitting: boolean;
  submitError: string | null;
  bookingComplete: boolean;
}

export const initialState: BookingState = {
  step: 1,
  selectedService: null,
  selectedDate: undefined,
  selectedSlot: null,
  submitting: false,
  submitError: null,
  bookingComplete: false,
};

export type BookingAction =
  | { type: "SELECT_SERVICE"; service: Service }
  | { type: "GO_TO_STEP"; step: Step }
  | { type: "SELECT_DATE"; date: Date }
  | { type: "SELECT_SLOT"; slot: Slot }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_ERROR"; error: string }
  | { type: "SUBMIT_SUCCESS" };

export function bookingReducer(
  state: BookingState,
  action: BookingAction,
): BookingState {
  switch (action.type) {
    case "SELECT_SERVICE":
      return { ...state, selectedService: action.service };

    case "GO_TO_STEP":
      return { ...state, step: action.step };

    case "SELECT_DATE":
      return { ...state, selectedDate: action.date, selectedSlot: null };

    case "SELECT_SLOT":
      return { ...state, selectedSlot: action.slot };

    case "SUBMIT_START":
      return { ...state, submitting: true, submitError: null };

    case "SUBMIT_ERROR":
      return { ...state, submitting: false, submitError: action.error };

    case "SUBMIT_SUCCESS":
      return { ...state, submitting: false, bookingComplete: true };

    default:
      return state;
  }
}
