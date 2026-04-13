import { LeaderboardEntry, MatchEvent, NormalizedMatchState, Prediction, UserAnswer } from "@/lib/types/domain";

class MemoryStore {
  match = new Map<string, NormalizedMatchState>();
  active = new Map<string, Prediction[]>();
  resolved = new Map<string, Prediction[]>();
  answers = new Map<string, UserAnswer[]>();
  leaderboard = new Map<string, Map<string, LeaderboardEntry>>();

  getMatch(matchId: string) { return this.match.get(matchId); }
  setMatch(s: NormalizedMatchState) { this.match.set(s.matchId, s); }
  getActive(matchId: string) { return this.active.get(matchId) ?? []; }
  setActive(matchId: string, p: Prediction[]) { this.active.set(matchId, p); }
  pushResolved(matchId: string, p: Prediction[]) { this.resolved.set(matchId, [...(this.resolved.get(matchId) ?? []), ...p].slice(-20)); }
  getResolved(matchId: string) { return this.resolved.get(matchId) ?? []; }
  addAnswer(matchId: string, answer: UserAnswer) {
    const list = this.answers.get(matchId) ?? [];
    if (list.some((a) => a.userId === answer.userId && a.predictionId === answer.predictionId)) return false;
    list.push(answer);
    this.answers.set(matchId, list);
    return true;
  }
  answersForMatch(matchId: string) { return this.answers.get(matchId) ?? []; }
  getLeaderboard(matchId: string) { return Array.from((this.leaderboard.get(matchId) ?? new Map()).values()).sort((a,b)=>b.points-a.points); }
  getLeaderboardMap(matchId: string) {
    if (!this.leaderboard.has(matchId)) this.leaderboard.set(matchId, new Map());
    return this.leaderboard.get(matchId)!;
  }

  injectEvents(matchId: string, events: MatchEvent[]) {
    const st = this.match.get(matchId);
    if (!st) return;
    st.recentEvents = [...st.recentEvents, ...events].slice(-50);
    st.minute = Math.max(st.minute, ...events.map((e) => e.minute));
    st.lastUpdatedAt = new Date().toISOString();
    this.match.set(matchId, st);
  }
}

export const memoryStore = new MemoryStore();
