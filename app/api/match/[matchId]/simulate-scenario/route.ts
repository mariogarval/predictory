import { loadScenario } from "@/lib/engines/simulation-engine";
import { memoryStore } from "@/lib/store/memory-store";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { matchId: string } }) {
  const { scenario } = await req.json();
  if (process.env.USE_MOCKS !== "true") return NextResponse.json({ error: "Mock mode disabled" }, { status: 400 });
  memoryStore.injectEvents(params.matchId, loadScenario(scenario));
  return NextResponse.json({ ok: true });
}
