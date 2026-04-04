import { prisma } from "@/lib/db/prisma";
import {
  addMinutes,
  startOfDay,
  endOfDay,
  parse,
  isBefore,
  isAfter,
} from "date-fns";

export async function getAvailableSlots(
  tenantId: string,
  serviceId: string,
  date: Date,
) {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service) return [];

  const dayOfWeek = date.getDay();

  const weeklySlots = await prisma.availabilityWeekly.findMany({
    where: {
      tenantId,
      weekday: dayOfWeek,
    },
  });

  if (weeklySlots.length === 0) return [];

  const exception = await prisma.availabilityException.findFirst({
    where: {
      tenantId,
      date: {
        gte: startOfDay(date),
        lte: endOfDay(date),
      },
    },
  });

  if (exception?.isClosed) return [];

  const existingBookings = await prisma.booking.findMany({
    where: {
      tenantId,
      startTime: {
        gte: startOfDay(date),
        lte: endOfDay(date),
      },
      status: {
        in: ["CONFIRMED", "PENDING_PAYMENT"],
      },
    },
  });

  const slots: { startTime: Date; endTime: Date; available: boolean }[] = [];
  const durationMinutes = service.durationMinutes;

  for (const weeklySlot of weeklySlots) {
    const startTime = exception?.startTime
      ? parse(exception.startTime, "HH:mm", date)
      : parse(weeklySlot.startTime, "HH:mm", date);
    const slotEndTime = exception?.endTime
      ? parse(exception.endTime, "HH:mm", date)
      : parse(weeklySlot.endTime, "HH:mm", date);

    let current = startTime;

    while (
      isBefore(addMinutes(current, durationMinutes), slotEndTime) ||
      addMinutes(current, durationMinutes).getTime() === slotEndTime.getTime()
    ) {
      const slotEnd = addMinutes(current, durationMinutes);

      const isBooked = existingBookings.some((booking) => {
        return (
          isBefore(current, booking.endTime) &&
          isAfter(slotEnd, booking.startTime)
        );
      });

      slots.push({
        startTime: current,
        endTime: slotEnd,
        available: !isBooked,
      });

      current = addMinutes(current, durationMinutes);
    }
  }

  return slots;
}

export async function createBooking(data: {
  tenantId: string;
  serviceId: string;
  userId: string;
  startTime: Date;
  endTime: Date;
  notes?: string;
  status?: "PENDING_PAYMENT" | "CONFIRMED";
}) {
  return prisma.booking.create({
    data: {
      tenantId: data.tenantId,
      serviceId: data.serviceId,
      userId: data.userId,
      startTime: data.startTime,
      endTime: data.endTime,
      notes: data.notes,
      status: data.status ?? "CONFIRMED",
    },
    include: {
      service: true,
      tenant: true,
    },
  });
}

export async function getBookingsForTenant(
  tenantId: string,
  filters?: {
    status?: string;
    from?: Date;
    to?: Date;
  },
) {
  return prisma.booking.findMany({
    where: {
      tenantId,
      ...(filters?.status && { status: filters.status as any }),
      ...(filters?.from && {
        startTime: { gte: filters.from },
      }),
      ...(filters?.to && {
        endTime: { lte: filters.to },
      }),
    },
    include: {
      service: true,
      user: {
        select: {
          id: true,
          name: true,
          lastName: true,
          email: true,
          phone: true,
        },
      },
      payment: true,
    },
    orderBy: { startTime: "desc" },
  });
}

export async function getBookingsForUser(userId: string) {
  return prisma.booking.findMany({
    where: { userId },
    include: {
      service: true,
      tenant: true,
      payment: true,
    },
    orderBy: { startTime: "desc" },
  });
}

export async function cancelBooking(bookingId: string) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: { status: "CANCELLED" },
  });
}
