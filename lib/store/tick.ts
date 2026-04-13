import { fetchSummary } from "@/lib/espn/client";
import { normalizeFromSummary } from "@/lib/espn/normalizer";
import { maybeGeneratePrediction } from "@/lib/engines/prediction-engine";
import { resolvePredictions } from "@/lib/engines/resolution-engine";
import { scorePrediction } from "@/lib/engines/scoring-engine";
import { memoryStore } from "@/lib/store/memory-store";

function ensureMock(matchId: string) {
  if (memoryStore.getMatch(matchId)) return;
  memoryStore.setMatch({
    matchId,
    competition: "UEFA Champions League",
    status: "live",
    minute: 1,
    period: 1,
    homeTeam: { id: "atm", name: "Atletico Madrid", shortName: "Atletico", score: 0 },
    awayTeam: { id: "bar", name: "Barcelona", shortName: "Barcelona", score: 0 },
    stats: {},
    recentEvents: [],
    momentum: { home: 0, away: 0 },
    lastUpdatedAt: new Date().toISOString()
  });
}

export async function runTick(matchId: string) {
  if (process.env.USE_MOCKS === "true") {
    ensureMock(matchId);
  } else {
    const summary = await fetchSummary(matchId);
    memoryStore.setMatch(normalizeFromSummary(matchId, summary));
  }
  const st = memoryStore.getMatch(matchId);
  if (!st) return { error: "No match state" };

  const resolvedState = resolvePredictions(memoryStore.getActive(matchId), st.recentEvents);
  const resolved = resolvedState.filter((p) => p.status === "resolved");
  const still = resolvedState.filter((p) => p.status !== "resolved");
  memoryStore.setActive(matchId, still);
  memoryStore.pushResolved(matchId, resolved);

  for (const p of resolved) scorePrediction(p, memoryStore.answersForMatch(matchId), memoryStore.getLeaderboardMap(matchId));

  const last = [...still, ...memoryStore.getResolved(matchId)].slice(-1)[0]?.createdAt;
  const newP = maybeGeneratePrediction(st, still, last);
  if (newP) memoryStore.setActive(matchId, [...memoryStore.getActive(matchId), newP]);

  return { state: st, active: memoryStore.getActive(matchId), resolved: memoryStore.getResolved(matchId) };
}
