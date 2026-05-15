import { NextResponse } from "next/server";
import { db } from "@/lib/firebase/admin";
import { advisorySchema } from "@/lib/validators";

export async function POST(req: Request) {
  const parsed = advisorySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const data = { ...parsed.data, createdAt: new Date().toISOString(), status: "LIVE" };
  const ref = await db.collection("advisorySignals").add(data);
  await db.collection("notifications").add({
    userId: data.clientId,
    title: `New ${data.signal} signal`,
    body: `${data.stockName} @ ${data.entryPrice}`,
    read: false,
    createdAt: data.createdAt
  });
  return NextResponse.json({ id: ref.id, ...data });
}
