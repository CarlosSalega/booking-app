import { getServerSession } from "next-auth";
import { authOptions } from "./auth-options";
import { prisma } from "@/lib/db/prisma";
import { Prisma } from "../../../prisma/generated/prisma/client";

type UserWithTenants = Prisma.UserGetPayload<{
  include: {
    tenantUsers: {
      include: {
        tenant: true;
      };
    };
  };
}>;

export async function getSession() {
  return getServerSession(authOptions);
}

export async function getCurrentUser(): Promise<UserWithTenants | null> {
  const session = await getSession();

  if (!session?.user?.id) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      tenantUsers: {
        include: {
          tenant: true,
        },
      },
    },
  });

  return user;
}

export async function getSessionTenants() {
  const session = await getSession();

  if (!session?.user?.tenants) {
    return [];
  }

  return session.user.tenants;
}

export async function getUserTenants(userId: string) {
  return prisma.tenantUser.findMany({
    where: { userId },
    include: { tenant: true },
  });
}

export async function getUserRoleInTenant(userId: string, tenantId: string) {
  const session = await getSession();

  const sessionTenant = session?.user?.tenants?.find(
    (t) => t.tenantId === tenantId,
  );

  if (sessionTenant) {
    return sessionTenant.role;
  }

  const tenantUser = await prisma.tenantUser.findUnique({
    where: {
      tenantId_userId: {
        tenantId,
        userId,
      },
    },
  });

  return tenantUser?.role ?? null;
}
