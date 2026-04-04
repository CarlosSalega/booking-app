"use client";

import { useReducer } from "react";
import { useRouter } from "next/navigation";
import { bookingReducer, initialState, Service } from "./booking-reducer";
import { useAvailableSlots } from "./hooks/use-available-slots";
import { createBookingAction } from "@/app/[tenantSlug]/actions";
import {
  StepService,
  StepDateTime,
  StepPatientForm,
  PatientFormData,
  BookingComplete,
} from "@/components/booking/components";

import { Slot } from "./utils/filter-expired-slots";

interface BookingFlowProps {
  tenant: {
    id: string;
    slug: string;
    name: string;
    primaryColor: string | null;
  };
  services: Service[];
  availability: { weekday: number; startTime: string; endTime: string }[];
}

export function BookingFlow({
  tenant,
  services,
  availability = [],
}: BookingFlowProps) {
  const router = useRouter();
  const [state, dispatch] = useReducer(bookingReducer, initialState);
  const {
    slots,
    loading: loadingSlots,
    error: slotsError,
    fetch: fetchSlots,
    reset: resetSlots,
  } = useAvailableSlots();

  const enabledWeekdays = availability.map((a) => a.weekday);

  async function handleDateSelect(date: Date) {
    if (!state.selectedService) return;
    dispatch({ type: "SELECT_DATE", date });
    await fetchSlots(tenant.id, state.selectedService.id, date);
  }

  function handleServiceSelect(service: Service) {
    dispatch({ type: "SELECT_SERVICE", service });
    resetSlots();
  }

  async function handlePatientFormSubmit(data: PatientFormData) {
    if (!state.selectedService || !state.selectedSlot) return;

    dispatch({ type: "SUBMIT_START" });

    const result = await createBookingAction({
      tenantId: tenant.id,
      tenantSlug: tenant.slug,
      serviceId: state.selectedService.id,
      startTime: state.selectedSlot.startTime,
      ...data,
    });

    if (result.error) {
      dispatch({ type: "SUBMIT_ERROR", error: result.error });
      return;
    }

    if (result.requiresPayment && result.checkoutUrl) {
      router.push(result.checkoutUrl);
      return;
    }

    dispatch({ type: "SUBMIT_SUCCESS" });
  }

  if (
    state.bookingComplete &&
    state.selectedService &&
    state.selectedDate &&
    state.selectedSlot
  ) {
    return (
      <BookingComplete
        selectedService={state.selectedService}
        selectedDate={state.selectedDate}
        selectedSlot={state.selectedSlot}
      />
    );
  }

  return (
    <div className="space-y-6">
      {state.step === 1 && (
        <StepService
          services={services}
          selectedService={state.selectedService}
          onSelect={handleServiceSelect}
          onNext={() => dispatch({ type: "GO_TO_STEP", step: 2 })}
        />
      )}

      {state.step === 2 && (
        <StepDateTime
          enabledWeekdays={enabledWeekdays}
          selectedDate={state.selectedDate}
          slots={slots}
          loadingSlots={loadingSlots}
          slotsError={slotsError}
          selectedSlot={state.selectedSlot}
          onDateSelect={handleDateSelect}
          onSlotSelect={(slot: Slot) => dispatch({ type: "SELECT_SLOT", slot })}
          onBack={() => dispatch({ type: "GO_TO_STEP", step: 1 })}
          onNext={() => dispatch({ type: "GO_TO_STEP", step: 3 })}
        />
      )}

      {state.step === 3 &&
        state.selectedService &&
        state.selectedDate &&
        state.selectedSlot && (
          <StepPatientForm
            selectedService={state.selectedService}
            selectedDate={state.selectedDate}
            selectedSlot={state.selectedSlot}
            submitting={state.submitting}
            error={state.submitError}
            onBack={() => dispatch({ type: "GO_TO_STEP", step: 2 })}
            onSubmit={handlePatientFormSubmit}
          />
        )}
    </div>
  );
}
