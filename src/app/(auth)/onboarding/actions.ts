"use server";

import { prisma } from "@/lib/db/prisma";
import { getSession } from "@/lib/auth/session";
import {
  serviceSchema,
  availabilitySchema,
  brandingSchema,
} from "@/lib/validations";

async function getTenantForCurrentUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const tenantUser = await prisma.tenantUser.findFirst({
    where: { userId: session.user.id, role: "ADMIN" },
    include: { tenant: true },
  });

  return tenantUser?.tenant ?? null;
}

export async function createServiceAction(formData: FormData) {
  const tenant = await getTenantForCurrentUser();
  if (!tenant) return { error: "No autorizado" };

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
    data: {
      ...parsed.data,
      tenantId: tenant.id,
    },
  });

  return { success: true };
}

export async function saveAvailabilityAction(
  slots: { weekday: number; startTime: string; endTime: string }[],
) {
  const tenant = await getTenantForCurrentUser();
  if (!tenant) return { error: "No autorizado" };

  for (const slot of slots) {
    const parsed = availabilitySchema.safeParse(slot);
    if (!parsed.success) return { error: parsed.error.issues[0].message };
  }

  await prisma.availabilityWeekly.deleteMany({
    where: { tenantId: tenant.id },
  });

  await prisma.availabilityWeekly.createMany({
    data: slots.map((slot) => ({
      tenantId: tenant.id,
      weekday: slot.weekday,
      startTime: slot.startTime,
      endTime: slot.endTime,
    })),
  });

  return { success: true };
}

export async function saveBrandingAction(formData: FormData) {
  const tenant = await getTenantForCurrentUser();
  if (!tenant) return { error: "No autorizado" };

  const raw = {
    logoUrl: (formData.get("logoUrl") as string) || "",
    bannerUrl: (formData.get("bannerUrl") as string) || "",
    primaryColor: (formData.get("primaryColor") as string) || "#0d9488",
    secondaryColor: (formData.get("secondaryColor") as string) || "#f0fdfa",
  };

  const parsed = brandingSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await prisma.tenant.update({
    where: { id: tenant.id },
    data: parsed.data,
  });

  return { success: true };
}

export async function savePaymentSettingsAction(requiresDeposit: boolean) {
  const tenant = await getTenantForCurrentUser();
  if (!tenant) return { error: "No autorizado" };

  await prisma.tenant.update({
    where: { id: tenant.id },
    data: {
      requiresDeposit,
      mpAccessToken: requiresDeposit ? "mock_mp_access_token" : null,
    },
  });

  return { success: true };
}

export async function completeOnboardingAction() {
  const tenant = await getTenantForCurrentUser();
  if (!tenant) return { error: "No autorizado" };

  await prisma.tenant.update({
    where: { id: tenant.id },
    data: { onboardingCompleted: true },
  });

  return { success: true };
}
