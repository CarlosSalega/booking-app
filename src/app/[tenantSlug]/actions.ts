"use server";

import { prisma } from "@/lib/db/prisma";
import { getAvailableSlots, createBooking } from "@/lib/bookings";
import { getPaymentProvider } from "@/lib/payments";
import { bookingPatientSchema } from "@/lib/validations";
import { addMinutes } from "date-fns";
import bcrypt from "bcryptjs";

function hashPassword(password: string) {
  return bcrypt.hashSync(password, 10);
}

export async function getAvailableSlotsAction(
  tenantId: string,
  serviceId: string,
  dateStr: string,
) {
  const date = new Date(dateStr);
  const slots = await getAvailableSlots(tenantId, serviceId, date);

  return slots.map((slot) => ({
    startTime: slot.startTime.toISOString(),
    endTime: slot.endTime.toISOString(),
    available: slot.available,
  }));
}

export async function createBookingAction(data: {
  tenantId: string;
  tenantSlug: string;
  serviceId: string;
  startTime: string;
  patientName: string;
  patientLastName: string;
  patientEmail: string;
  patientPhone: string;
}) {
  const patientParsed = bookingPatientSchema.safeParse({
    name: data.patientName,
    lastName: data.patientLastName,
    email: data.patientEmail,
    phone: data.patientPhone,
  });

  if (!patientParsed.success) {
    return { error: patientParsed.error.issues[0].message };
  }

  let user = await prisma.user.findUnique({
    where: { email: data.patientEmail },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: data.patientEmail,
        name: data.patientName,
        lastName: data.patientLastName,
        phone: data.patientPhone,
        password: hashPassword(data.patientEmail),
      },
    });
  }

  const service = await prisma.service.findUnique({
    where: { id: data.serviceId },
  });

  if (!service) return { error: "Servicio no encontrado" };

  const startTime = new Date(data.startTime);
  const endTime = addMinutes(startTime, service.durationMinutes);

  const existingBooking = await prisma.booking.findFirst({
    where: {
      tenantId: data.tenantId,
      startTime,
      status: { in: ["CONFIRMED", "PENDING_PAYMENT"] },
    },
  });

  if (existingBooking) {
    return { error: "Ese horario ya no esta disponible. Elegí otro." };
  }

  const needsPayment =
    service.requiresDeposit &&
    service.depositAmount &&
    service.depositAmount > 0;

  const booking = await createBooking({
    tenantId: data.tenantId,
    serviceId: data.serviceId,
    userId: user.id,
    startTime,
    endTime,
    status: needsPayment ? "PENDING_PAYMENT" : "CONFIRMED",
  });

  if (needsPayment) {
    const provider = getPaymentProvider();
    const checkout = await provider.createCheckout({
      bookingId: booking.id,
      amount: service.depositAmount!,
      description: `seña - ${service.name}`,
      tenantSlug: data.tenantSlug,
    });

    await prisma.payment.create({
      data: {
        bookingId: booking.id,
        provider: "mercadopago",
        externalId: checkout.externalId,
        amount: service.depositAmount!,
        status: "INITIATED",
      },
    });

    return {
      success: true,
      requiresPayment: true,
      checkoutUrl: checkout.checkoutUrl,
      bookingId: booking.id,
    };
  }

  return { success: true, requiresPayment: false, bookingId: booking.id };
}
