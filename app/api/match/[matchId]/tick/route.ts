import { runTick } from "@/lib/store/tick";
import { NextResponse } from "next/server";

export async function POST(_: Request, { params }: { params: { matchId: string } }) {
  const out = await runTick(params.matchId);
  return NextResponse.json(out);
}
