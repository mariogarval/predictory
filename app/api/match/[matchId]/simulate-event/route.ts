import { memoryStore } from "@/lib/store/memory-store";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { matchId: string } }) {
  const event = await req.json();
  if (process.env.USE_MOCKS !== "true") return NextResponse.json({ error: "Mock mode disabled" }, { status: 400 });
  memoryStore.injectEvents(params.matchId, [{ ...event, id: event.id ?? crypto.randomUUID(), timestamp: event.timestamp ?? new Date().toISOString() }]);
  return NextResponse.json({ ok: true });
}
