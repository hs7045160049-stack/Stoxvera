import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  const { idToken } = await req.json();
  if (!idToken) return NextResponse.json({ error: "idToken required" }, { status: 400 });
  const expiresIn = 1000 * 60 * 60 * 24 * 5;
  const sessionCookie = await adminAuth.createSessionCookie(idToken, { expiresIn });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("stoxvera_session", sessionCookie, { maxAge: expiresIn / 1000, httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  return res;
}
