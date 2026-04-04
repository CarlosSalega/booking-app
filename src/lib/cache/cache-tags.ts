export const CacheTags = {
  services: (tenantId: string) => `services:${tenantId}`,
  availability: (tenantId: string) => `availability:${tenantId}`,
} as const;
