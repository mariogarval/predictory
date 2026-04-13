import { memoryStore } from "@/lib/store/memory-store";
import { runTick } from "@/lib/store/tick";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { matchId: string } }) {
  const matchId = params.matchId;
  if (!memoryStore.getMatch(matchId)) await runTick(matchId);
  const st = memoryStore.getMatch(matchId);
  if (!st) return NextResponse.json({ error: "No state" }, { status: 404 });
  return NextResponse.json(st);
}
