import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = ["/", "/login", "/register"];
const AUTH_ROUTES = ["/login", "/register"];
const DASHBOARD_PREFIX = "/dashboard";
const ONBOARDING_ROUTE = "/onboarding";
const MIS_TURNOS_ROUTE = "/mis-turnos";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isAuthenticated = !!token;
  const isAuthRoute = AUTH_ROUTES.includes(pathname);
  const isDashboardRoute = pathname.startsWith(DASHBOARD_PREFIX);
  const isOnboardingRoute = pathname === ONBOARDING_ROUTE;

  if (isAuthenticated && isAuthRoute) {
    return NextResponse.redirect(new URL(DASHBOARD_PREFIX, req.url));
  }

  if (!isAuthenticated && isDashboardRoute) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!isAuthenticated && pathname === MIS_TURNOS_ROUTE) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!isAuthenticated && isOnboardingRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (
    isAuthenticated &&
    !isOnboardingRoute &&
    !isDashboardRoute &&
    token?.needsOnboarding === true
  ) {
    return NextResponse.redirect(new URL(ONBOARDING_ROUTE, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - public folder assets
     * - API routes (handled separately)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico)|api/).*)",
  ],
};
