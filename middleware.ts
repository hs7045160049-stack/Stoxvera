import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const session = req.cookies.get("stoxvera_session")?.value;
  const protectedPaths = ["/dashboard", "/admin"];
  if (protectedPaths.some((p) => req.nextUrl.pathname.startsWith(p)) && !session) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*", "/admin/:path*"] };
