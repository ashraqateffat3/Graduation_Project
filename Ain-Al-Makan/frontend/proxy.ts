import { NextResponse } from "next/server";
import { auth } from "@/auth";

// Pages that anyone can open without logging in
const publicPaths = ["/login", "/register"];

export const proxy = auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const isPublic = publicPaths.includes(pathname);

  // Not logged in and trying to open a private page -> go to login
  if (!isLoggedIn && !isPublic) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  // Already logged in and opening login/register -> go to dashboard
  if (isLoggedIn && isPublic) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  // Run on every page except the auth API, Next.js internals, and the icon
  matcher: ["/((?!api|_next/static|_next/image|icon.svg|favicon.ico).*)"],
};