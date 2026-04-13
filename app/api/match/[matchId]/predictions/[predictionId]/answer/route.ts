import { memoryStore } from "@/lib/store/memory-store";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { matchId: string; predictionId: string } }) {
  const { userId, optionId } = await req.json();
  if (!userId || !optionId) return NextResponse.json({ error: "userId and optionId required" }, { status: 400 });
  const ok = memoryStore.addAnswer(params.matchId, {
    id: crypto.randomUUID(), userId, optionId, predictionId: params.predictionId, answeredAt: new Date().toISOString()
  });
  if (!ok) return NextResponse.json({ error: "Already answered" }, { status: 409 });
  return NextResponse.json({ ok: true });
}
