"use server";

import { prisma } from "@/lib/db/prisma";
import { getCurrentUser } from "@/lib/auth/session";
import {
  serviceSchema,
  availabilitySchema,
  brandingSchema,
} from "@/lib/validations";
import { revalidatePath, revalidateTag } from "next/cache";
import { CacheTags } from "@/lib/cache/cache-tags";

async function getTenantId() {
  const user = await getCurrentUser();
  const tenantUser = user?.tenantUsers[0];
  if (!tenantUser) throw new Error("No autorizado");
  return tenantUser.tenantId;
}

export async function createServiceDashboardAction(formData: FormData) {
  const tenantId = await getTenantId();

  const raw = {
    name: formData.get("name") as string,
    description: (formData.get("description") as string) || undefined,
    durationMinutes: Number(formData.get("durationMinutes")),
    price: Number(formData.get("price")),
    requiresDeposit: formData.get("requiresDeposit") === "on",
    depositAmount: formData.get("depositAmount")
      ? Number(formData.get("depositAmount"))
      : undefined,
  };

  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await prisma.service.create({
    data: { ...parsed.data, tenantId },
  });

  revalidateTag(CacheTags.services(tenantId), "page");
  revalidatePath("/dashboard/services");
  return { success: true };
}

export async function updateServiceAction(
  serviceId: string,
  formData: FormData,
) {
  const tenantId = await getTenantId();

  const raw = {
    name: formData.get("name") as string,
    description: (formData.get("description") as string) || undefined,
    durationMinutes: Number(formData.get("durationMinutes")),
    price: Number(formData.get("price")),
    requiresDeposit: formData.get("requiresDeposit") === "on",
    depositAmount: formData.get("depositAmount")
      ? Number(formData.get("depositAmount"))
      : undefined,
  };

  const parsed = serviceSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await prisma.service.update({
    where: { id: serviceId, tenantId },
    data: parsed.data,
  });

  revalidateTag(CacheTags.services(tenantId), "page");
  revalidatePath("/dashboard/services");
  return { success: true };
}

export async function deleteServiceAction(serviceId: string) {
  const tenantId = await getTenantId();

  await prisma.service.update({
    where: { id: serviceId, tenantId },
    data: { active: false },
  });

  revalidateTag(CacheTags.services(tenantId), "page");
  revalidatePath("/dashboard/services");
  return { success: true };
}

export async function saveAvailabilityDashboardAction(
  slots: { weekday: number; startTime: string; endTime: string }[],
) {
  const tenantId = await getTenantId();

  for (const slot of slots) {
    const parsed = availabilitySchema.safeParse(slot);
    if (!parsed.success) return { error: parsed.error.issues[0].message };
  }

  await prisma.availabilityWeekly.deleteMany({ where: { tenantId } });

  if (slots.length > 0) {
    await prisma.availabilityWeekly.createMany({
      data: slots.map((slot) => ({ tenantId, ...slot })),
    });
  }

  revalidateTag(CacheTags.availability(tenantId), "page");
  revalidatePath("/dashboard/availability");
  return { success: true };
}

export async function saveBrandingDashboardAction(formData: FormData) {
  const tenantId = await getTenantId();

  const raw = {
    logoUrl: (formData.get("logoUrl") as string) || "",
    bannerUrl: (formData.get("bannerUrl") as string) || "",
    primaryColor: (formData.get("primaryColor") as string) || "",
    secondaryColor: (formData.get("secondaryColor") as string) || "",
  };

  const parsed = brandingSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await prisma.tenant.update({
    where: { id: tenantId },
    data: parsed.data,
  });

  revalidatePath("/dashboard/settings");
  return { success: true };
}

export async function savePaymentDashboardAction(requiresDeposit: boolean) {
  const tenantId = await getTenantId();

  await prisma.tenant.update({
    where: { id: tenantId },
    data: {
      requiresDeposit,
      mpAccessToken: requiresDeposit ? "mock_mp_access_token" : null,
    },
  });

  revalidatePath("/dashboard/settings");
  return { success: true };
}

export async function cancelBookingDashboardAction(bookingId: string) {
  const tenantId = await getTenantId();

  await prisma.booking.update({
    where: { id: bookingId, tenantId },
    data: { status: "CANCELLED" },
  });

  revalidatePath("/dashboard/bookings");
  return { success: true };
}

export async function markNoShowAction(bookingId: string) {
  const tenantId = await getTenantId();

  await prisma.booking.update({
    where: { id: bookingId, tenantId },
    data: { status: "NO_SHOW" },
  });

  revalidatePath("/dashboard/bookings");
  return { success: true };
}
