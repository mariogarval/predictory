import { discoverTargetMatch } from "@/lib/espn/client";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    if (process.env.TARGET_MATCH_ID) return NextResponse.json({ matchId: process.env.TARGET_MATCH_ID, source: "env" });
    const ev = await discoverTargetMatch();
    if (!ev) return NextResponse.json({ error: "Atletico Madrid vs Barcelona not found" }, { status: 404 });
    return NextResponse.json({ matchId: ev.id, event: ev, source: "espn" });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
