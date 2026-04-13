import { MatchEvent } from "@/lib/types/domain";

const now = Date.now();
const ev = (id: string, type: MatchEvent["type"], minute: number, teamSide?: MatchEvent["teamSide"]): MatchEvent => ({
  id,
  type,
  minute,
  teamSide,
  timestamp: new Date(now + minute * 1000).toISOString()
});

export const scenarios: Record<string, MatchEvent[]> = {
  quiet_opening: [ev("q1", "other", 2), ev("q2", "foul", 5, "home")],
  barca_pressure: [ev("b1", "dangerous_attack", 20, "away"), ev("b2", "shot", 21, "away"), ev("b3", "corner", 22, "away")],
  atletico_foul_streak: [ev("a1", "foul", 55, "home"), ev("a2", "foul", 57, "home"), ev("a3", "yellow_card", 58, "home")],
  consecutive_corners: [ev("c1", "corner", 40, "away"), ev("c2", "corner", 41, "home"), ev("c3", "corner", 42, "away")],
  goal_after_pressure: [ev("g1", "shot_on_target", 66, "away"), ev("g2", "corner", 67, "away"), ev("g3", "goal", 68, "away")]
};
