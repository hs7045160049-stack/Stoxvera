import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");
  if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });
  const snap = await db.collection("notifications").where("userId", "==", userId).orderBy("createdAt", "desc").limit(100).get();
  return NextResponse.json({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
}
