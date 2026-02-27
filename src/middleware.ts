import { NextRequest, NextResponse } from "next/server";

// Routes that require authentication
const protectedRoutes = ["/my-list", "/watch", "/profile", "/admin"];
// Routes only for unauthenticated users
const authRoutes = ["/login", "/signup", "/verify"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = request.cookies.has("ss-access-token");

  // Redirect unauthenticated users away from protected routes
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!hasToken) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect authenticated users away from auth pages
  if (authRoutes.some((route) => pathname.startsWith(route))) {
    if (hasToken) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // Admin route: check for admin role in id-token claims
  if (pathname.startsWith("/admin")) {
    // Full role check happens server-side in admin layout.
    // Middleware just ensures a token exists (already handled above).
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all routes except static files and API
    "/((?!_next/static|_next/image|favicon.ico|api).*)",
  ],
};
