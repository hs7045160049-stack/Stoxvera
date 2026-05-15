import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/admin";

export async function POST(req: Request) {
  const { roomId, senderId, recipientId, content } = await req.json();
  const createdAt = new Date().toISOString();
  const ref = await db.collection("messages").add({ roomId, senderId, recipientId, content, seen: false, createdAt });
  return NextResponse.json({ id: ref.id, roomId, senderId, recipientId, content, seen: false, createdAt });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const roomId = searchParams.get("roomId");
  if (!roomId) return NextResponse.json({ error: "roomId required" }, { status: 400 });
  const snap = await db.collection("messages").where("roomId", "==", roomId).orderBy("createdAt", "asc").limit(200).get();
  return NextResponse.json({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })) });
}
