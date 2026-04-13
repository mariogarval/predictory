import { NormalizedMatchState, Prediction, PredictionTemplateType } from "@/lib/types/domain";

const CADENCE_MS = { high: 45_000, med: 60_000, low: 90_000 };

export function computeIntensity(state: NormalizedMatchState) {
  const nowMin = state.minute;
  const shots5 = state.recentEvents.filter((e) => ["shot", "shot_on_target"].includes(e.type) && nowMin - e.minute <= 5).length;
  const corners5 = state.recentEvents.filter((e) => e.type === "corner" && nowMin - e.minute <= 5).length;
  const fouls3 = state.recentEvents.filter((e) => e.type === "foul" && nowMin - e.minute <= 3).length;
  const yellows10 = state.recentEvents.filter((e) => e.type === "yellow_card" && nowMin - e.minute <= 10).length;
  const scoreTight = Math.abs(state.homeTeam.score - state.awayTeam.score) <= 1 ? 1 : 0;
  const score = shots5 * 2 + corners5 * 2 + fouls3 + yellows10 + scoreTight;
  if (score >= 8) return { band: "high" as const, score };
  if (score >= 4) return { band: "med" as const, score };
  return { band: "low" as const, score };
}

const templates: Record<PredictionTemplateType, { text: string; ms: number; options: (home: string, away: string) => {id:string,label:string}[] }> = {
  shot_next_2m: { text: "Will there be a shot in the next 2 minutes?", ms: 120000, options: () => [{ id: "yes", label: "Yes" }, { id: "no", label: "No" }] },
  next_corner_team: { text: "Which team will take the next corner?", ms: 180000, options: (h,a) => [{id:"away",label:a},{id:"home",label:h},{id:"none",label:"No corner in next 3 minutes"}] },
  foul_next_60s: { text: "Will there be a foul in the next 60 seconds?", ms: 60000, options: () => [{ id: "yes", label: "Yes" }, { id: "no", label: "No" }] },
  next_yellow_team: { text: "Which team gets the next yellow card?", ms: 300000, options: (h,a) => [{id:"away",label:a},{id:"home",label:h},{id:"none",label:"No yellow card in next 5 minutes"}] }
};

export function maybeGeneratePrediction(state: NormalizedMatchState, active: Prediction[], lastCreatedAt?: string) {
  if (state.status !== "live" || active.length >= 2) return null;
  const intensity = computeIntensity(state);
  const cadenceMs = CADENCE_MS[intensity.band];
  if (lastCreatedAt && Date.now() - new Date(lastCreatedAt).getTime() < cadenceMs) return null;
  const pool: PredictionTemplateType[] = intensity.band === "high" ? ["shot_next_2m","next_corner_team","foul_next_60s"] : intensity.band === "med" ? ["shot_next_2m","foul_next_60s","next_yellow_team"] : ["foul_next_60s","shot_next_2m"];
  const used = new Set(active.map((a) => a.templateType));
  const picked = pool.find((p) => !used.has(p));
  if (!picked) return null;
  const temp = templates[picked];
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    matchId: state.matchId,
    templateType: picked,
    text: temp.text,
    options: temp.options(state.homeTeam.shortName, state.awayTeam.shortName),
    createdAt: new Date(now).toISOString(),
    lockAt: new Date(now + 20_000).toISOString(),
    resolveBy: new Date(now + temp.ms).toISOString(),
    status: "active",
    confidence: Math.min(0.9, 0.5 + intensity.score / 20),
    generationReason: `intensity:${intensity.band}:${intensity.score}`,
    basedOnEventIds: state.recentEvents.slice(-5).map((e) => e.id)
  } as Prediction;
}
