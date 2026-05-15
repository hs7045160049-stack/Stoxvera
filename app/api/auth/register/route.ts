import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  const payload = await req.json();
  await db.collection("users").doc(payload.uid).set({
    name: payload.name,
    email: payload.email,
    role: payload.role ?? "USER",
    createdAt: new Date().toISOString(),
    subscriptionPlan: "FREE"
  }, { merge: true });
  return NextResponse.json({ ok: true });
}
