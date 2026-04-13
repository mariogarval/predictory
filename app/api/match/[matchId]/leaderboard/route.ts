import { memoryStore } from "@/lib/store/memory-store";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { matchId: string } }) {
  return NextResponse.json({ leaderboard: memoryStore.getLeaderboard(params.matchId).slice(0, 10) });
}
