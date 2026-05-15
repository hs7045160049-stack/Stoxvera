import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/admin";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const clientId = searchParams.get("clientId");
  if (!clientId) return NextResponse.json({ error: "clientId required" }, { status: 400 });

  const snap = await db.collection("advisorySignals").where("clientId", "==", clientId).orderBy("createdAt", "desc").limit(50).get();
  return NextResponse.json({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
}
