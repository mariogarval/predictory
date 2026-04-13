import { MatchCard } from "@/components/match-card";

async function getMatch() {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";
  const d = await fetch(`${base}/api/match/discover`, { cache: "no-store" }).then((r) => r.json()).catch(() => null);
  const id = d?.matchId ?? process.env.TARGET_MATCH_ID ?? "mock-atm-barca";
  const s = await fetch(`${base}/api/match/${id}/state`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({ matchId: id, status: "scheduled" }));
  return s;
}

export default async function HomePage() {
  const match = await getMatch();
  return <main className="max-w-md mx-auto p-4 space-y-4"><h1 className="text-2xl font-black">Predictory</h1><p className="text-muted text-sm">Read the game. Beat your friends.</p><MatchCard match={match} /></main>;
}
