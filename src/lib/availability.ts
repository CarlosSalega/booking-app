import { prisma } from "@/lib/db/prisma";

export async function getAvailabilityWeekly(tenantId: string) {
  return await prisma.availabilityWeekly.findMany({
    where: { tenantId },
    select: { weekday: true, startTime: true, endTime: true },
  });
}
