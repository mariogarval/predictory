import { MatchEvent, MatchEventType, MatchStatus, NormalizedMatchState, TeamSide } from "@/lib/types/domain";

function mapStatus(state?: string): MatchStatus {
  const s = (state ?? "").toLowerCase();
  if (s.includes("in") || s.includes("live") || s.includes("progress")) return "live";
  if (s.includes("half")) return "halftime";
  if (s.includes("final")) return "finished";
  return "scheduled";
}

function parseEventType(t: string): MatchEventType {
  const s = t.toLowerCase();
  if (s.includes("shot") && s.includes("target")) return "shot_on_target";
  if (s.includes("shot")) return "shot";
  if (s.includes("corner")) return "corner";
  if (s.includes("foul")) return "foul";
  if (s.includes("yellow")) return "yellow_card";
  if (s.includes("goal")) return "goal";
  if (s.includes("danger")) return "dangerous_attack";
  return "other";
}

const parseMinute = (clock?: string | number) => Number(String(clock ?? "0").replace(/[^0-9]/g, "")) || 0;

export function normalizeFromSummary(matchId: string, summary: any): NormalizedMatchState {
  const header = summary?.header?.competitions?.[0] ?? {};
  const competitors = header?.competitors ?? [];
  const home = competitors.find((c: any) => c.homeAway === "home") ?? competitors[0] ?? {};
  const away = competitors.find((c: any) => c.homeAway === "away") ?? competitors[1] ?? {};

  const events: MatchEvent[] = (summary?.feed?.entries ?? []).slice(-30).map((e: any, i: number) => {
    const teamSide: TeamSide | undefined = e?.awayScore === undefined && e?.homeScore === undefined ? undefined : (e.awayScore > e.homeScore ? "away" : "home");
    return {
      id: String(e.id ?? `${Date.now()}-${i}`),
      type: parseEventType(e.type?.text ?? e.text ?? "other"),
      teamSide,
      minute: parseMinute(e.clock?.displayValue ?? e.clock?.value),
      timestamp: e?.wallclock ?? new Date().toISOString(),
      playerName: e?.athletesInvolved?.[0]?.displayName,
      raw: e
    };
  });

  const minute = parseMinute(header?.status?.displayClock);
  const homePressure = events.filter((e) => e.teamSide === "home" && ["shot", "corner", "dangerous_attack"].includes(e.type)).length;
  const awayPressure = events.filter((e) => e.teamSide === "away" && ["shot", "corner", "dangerous_attack"].includes(e.type)).length;

  return {
    matchId,
    competition: summary?.header?.league?.name,
    status: mapStatus(header?.status?.type?.description ?? header?.status?.type?.name),
    minute,
    period: Number(header?.status?.period ?? 1),
    homeTeam: {
      id: String(home?.team?.id ?? "home"),
      name: home?.team?.displayName ?? "Home",
      shortName: home?.team?.shortDisplayName ?? "Home",
      score: Number(home?.score ?? 0),
      crest: home?.team?.logo
    },
    awayTeam: {
      id: String(away?.team?.id ?? "away"),
      name: away?.team?.displayName ?? "Away",
      shortName: away?.team?.shortDisplayName ?? "Away",
      score: Number(away?.score ?? 0),
      crest: away?.team?.logo
    },
    stats: {},
    recentEvents: events,
    momentum: { home: homePressure, away: awayPressure },
    lastUpdatedAt: new Date().toISOString()
  };
}
