import { prisma } from "@/lib/db/prisma";

export async function getTenantBySlug(slug: string) {
  return prisma.tenant.findUnique({
    where: { slug },
    include: {
      services: {
        where: { active: true },
        orderBy: { name: "asc" },
      },
      availabilityWeekly: {
        orderBy: { weekday: "asc" },
      },
      availabilityException: true,
    },
  });
}

export async function getTenantById(id: string) {
  return prisma.tenant.findUnique({
    where: { id },
  });
}

export async function updateTenantBranding(
  tenantId: string,
  data: {
    logoUrl?: string;
    bannerUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
  },
) {
  return prisma.tenant.update({
    where: { id: tenantId },
    data,
  });
}

export async function updateTenantOnboarding(tenantId: string) {
  return prisma.tenant.update({
    where: { id: tenantId },
    data: { onboardingCompleted: true },
  });
}
