"use client";

import { LeaderboardPreview } from "@/components/leaderboard-preview";
import { MatchHeader } from "@/components/match-header";
import { MomentumBar } from "@/components/momentum-bar";
import { PointsStreakBar } from "@/components/points-streak-bar";
import { PredictionCard } from "@/components/prediction-card";
import { RecentEventsTicker } from "@/components/recent-events-ticker";
import { useEffect, useState } from "react";

export default function MatchPage({ params }: { params: { matchId: string } }) {
  const [state, setState] = useState<any>(null);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [resolved, setResolved] = useState<any[]>([]);
  const [board, setBoard] = useState<any[]>([]);

  async function refresh() {
    await fetch(`/api/match/${params.matchId}/tick`, { method: "POST" });
    const [s, p, l] = await Promise.all([
      fetch(`/api/match/${params.matchId}/state`).then((r) => r.json()),
      fetch(`/api/match/${params.matchId}/predictions/active`).then((r) => r.json()),
      fetch(`/api/match/${params.matchId}/leaderboard`).then((r) => r.json())
    ]);
    setState(s); setPredictions(p.active ?? []); setResolved(p.resolved ?? []); setBoard(l.leaderboard ?? []);
  }

  useEffect(() => { refresh(); const i = setInterval(refresh, 12000); return () => clearInterval(i); }, [params.matchId]);
  if (!state) return <main className="max-w-md mx-auto p-4">Loading…</main>;

  return (
    <main className="max-w-md mx-auto p-4 space-y-3 pb-24">
      <MatchHeader state={state} />
      <MomentumBar home={state.momentum?.home} away={state.momentum?.away} />
      <RecentEventsTicker events={state.recentEvents ?? []} />
      <PointsStreakBar entry={board.find((b) => b.userId === "guest")} />
      {predictions[0] ? <PredictionCard prediction={predictions[0]} matchId={params.matchId} /> : <div className="surface rounded-xl p-4 text-muted text-sm">No active prompt. Waiting for next game moment.</div>}
      {predictions[1] && <PredictionCard prediction={predictions[1]} matchId={params.matchId} />}
      <LeaderboardPreview rows={board} />
      <div className="surface rounded-xl p-3 text-xs text-muted">Recent outcomes: {resolved.slice(-3).map((r) => `${r.text} → ${r.resultReason}`).join(" • ") || "None yet"}</div>
    </main>
  );
}
