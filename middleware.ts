// middleware.ts
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl } = req;
  const isAuthenticated = !!req.auth;

  // Only protect /profile and its subpaths
  const protectedPaths = ["/profile"];
  const isProtected = protectedPaths.some(
    (path) =>
      nextUrl.pathname === path || nextUrl.pathname.startsWith(path + "/")
  );

  if (!isProtected) {
    // Public path, allow through
    return NextResponse.next();
  }

  // Redirect unauthenticated users to home (landing page)
  if (!isAuthenticated) {
    const signInUrl = new URL("/", nextUrl.origin);
    // optional: preserve where they were trying to go
    signInUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Authenticated, allow through
  return NextResponse.next();
});

export const config = {
  matcher: ["/profile/:path*"], // only apply middleware to /profile
};
