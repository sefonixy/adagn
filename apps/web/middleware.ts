import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
const protectedRoutes = ["/dashboard", "/account", "/categories", "/posts/new", "/posts/[slug]/edit", "/posts/[slug]/delete", "/settings", "/account", "/logout"];

export default function middleware(req: NextRequest) {
  const casdoorUserCookie = req.cookies.get("casdoorUser");
  const isAuthenticated = casdoorUserCookie ? true : false;

  if (!isAuthenticated && protectedRoutes.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
}
