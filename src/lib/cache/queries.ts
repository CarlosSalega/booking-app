import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db/prisma";
import { CacheTags } from "./cache-tags";

export const getCachedServices = (tenantId: string) =>
  unstable_cache(
    () =>
      prisma.service.findMany({
        where: { tenantId, active: true },
        orderBy: { createdAt: "asc" },
      }),
    [CacheTags.services(tenantId)],
    { tags: [CacheTags.services(tenantId)] },
  )();

export const getCachedAvailability = (tenantId: string) =>
  unstable_cache(
    () =>
      prisma.availabilityWeekly.findMany({
        where: { tenantId },
        orderBy: { weekday: "asc" },
      }),
    [CacheTags.availability(tenantId)],
    { tags: [CacheTags.availability(tenantId)] },
  )();
