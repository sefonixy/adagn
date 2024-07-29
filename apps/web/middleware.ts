import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
const protectedRoutes = ["/dashboard", "/account", "/categories", "/posts/new", "/posts/[slug]/edit", "/posts/[slug]/delete", "/settings", "/account", "/logout"];

export default function middleware(req: NextRequest) {
  const casdoorUserCookie = req.cookies.get("casdoorUser");
  const isAuthenticated = casdoorUserCookie ? true : false;

  if (!isAuthenticated && protectedRoutes.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // if it's authenticated and  trying to access login page, redirect to dashboard
  if (isAuthenticated && req.nextUrl.pathname === "/login") {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  if(isAuthenticated && req.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return NextResponse.next()
}
