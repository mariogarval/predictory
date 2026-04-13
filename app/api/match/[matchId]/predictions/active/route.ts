import { memoryStore } from "@/lib/store/memory-store";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { matchId: string } }) {
  return NextResponse.json({ active: memoryStore.getActive(params.matchId), resolved: memoryStore.getResolved(params.matchId).slice(-8) });
}
