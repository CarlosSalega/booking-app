import { prisma } from "@/lib/db/prisma";
import { Role, BookingStatus, PaymentStatus } from "./generated/prisma/client";
import bcrypt from "bcryptjs";

function hashPassword(password: string) {
  return bcrypt.hashSync(password, 10);
}

async function main() {
  console.log("🌱 Seeding database...");

  const tenant = await prisma.tenant.create({
    data: {
      name: "Consultorio Dermatología Dra. Perez",
      slug: "draperez",
      primaryColor: "#2563eb",
      secondaryColor: "#0f172a",
      requiresDeposit: true,
      subscriptionActive: true,
      onboardingCompleted: true,
      mpAccessToken: "mock_mp_token",
    },
  });

  const admin = await prisma.user.create({
    data: {
      email: "admin@dragomez.com",
      name: "Ana",
      lastName: "Gómez",
      password: hashPassword("123456"),
      phone: "1112345678",
    },
  });

  const collaborator = await prisma.user.create({
    data: {
      email: "empleado@dragomez.com",
      name: "Secretaria",
      password: hashPassword("123456"),
    },
  });

  const client = await prisma.user.create({
    data: {
      email: "cliente@gmail.com",
      name: "Carlos",
      lastName: "Pérez",
      password: hashPassword("123456"),
      phone: "1160000000",
    },
  });

  await prisma.tenantUser.createMany({
    data: [
      {
        tenantId: tenant.id,
        userId: admin.id,
        role: Role.ADMIN,
      },
      {
        tenantId: tenant.id,
        userId: collaborator.id,
        role: Role.COLLABORATOR,
      },
    ],
  });

  const limpiezaFacial = await prisma.service.create({
    data: {
      tenantId: tenant.id,
      name: "Limpieza Facial Profunda",
      description: "Tratamiento completo de limpieza y revitalización.",
      durationMinutes: 60,
      price: 25000,
      requiresDeposit: true,
      depositAmount: 10000,
      imageUrl: "https://via.placeholder.com/300",
    },
  });

  const consulta = await prisma.service.create({
    data: {
      tenantId: tenant.id,
      name: "Consulta Dermatológica",
      durationMinutes: 30,
      price: 15000,
      requiresDeposit: false,
    },
  });

  await prisma.availabilityWeekly.createMany({
    data: [
      {
        tenantId: tenant.id,
        weekday: 1,
        startTime: "09:00",
        endTime: "18:00",
      },
      {
        tenantId: tenant.id,
        weekday: 2,
        startTime: "09:00",
        endTime: "18:00",
      },
      {
        tenantId: tenant.id,
        weekday: 3,
        startTime: "09:00",
        endTime: "18:00",
      },
    ],
  });

  const start = new Date();
  start.setDate(start.getDate() + 1);
  start.setHours(10, 0, 0, 0);

  const end = new Date(start);
  end.setMinutes(end.getMinutes() + limpiezaFacial.durationMinutes);

  const booking = await prisma.booking.create({
    data: {
      tenantId: tenant.id,
      serviceId: limpiezaFacial.id,
      userId: client.id,
      startTime: start,
      endTime: end,
      status: BookingStatus.CONFIRMED,
      notes: "Cliente con piel sensible.",
    },
  });

  await prisma.payment.create({
    data: {
      bookingId: booking.id,
      provider: "mercadopago",
      externalId: "MP-FAKE-123456",
      amount: limpiezaFacial.depositAmount ?? limpiezaFacial.price,
      status: PaymentStatus.APPROVED,
      rawWebhookPayload: {
        mock: true,
      },
    },
  });

  await prisma.auditLog.create({
    data: {
      tenantId: tenant.id,
      actorUserId: admin.id,
      action: "CREATE_SERVICE",
      entityType: "Service",
      entityId: limpiezaFacial.id,
      metadata: {
        serviceName: limpiezaFacial.name,
      },
    },
  });

  console.log("✅ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
