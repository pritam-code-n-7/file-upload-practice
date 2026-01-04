"use server";

import { type NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  //Routes which are not accessible
  const protectedRoutePrefixes = [
    "/",
  ];

  const publicRoutes = ["/login", "/signup"];
  
  // Get the current pathname
  const currentPath = req.nextUrl.pathname;

  const isPublicRoute = publicRoutes.includes(currentPath)

  // Exclude public routes from middleware
  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Checking the routes prefixes
  const isProtectedRoute = protectedRoutePrefixes.some((prefix) =>
    currentPath.startsWith(prefix)
  );


  if (isProtectedRoute) {
    const isAuth = req.cookies.get("token")?.value;

    // Protection from not authenticated users
    if (!isAuth) {
      return NextResponse.redirect(new URL("/login", req.nextUrl));
    }

  }

  return NextResponse.next();
}

// Exclude API routes, static files, and assets
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|assets/).*)",
  ],
};