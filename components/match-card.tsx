import Link from "next/link";
import { StatusPill } from "@/components/status-pill";

export function MatchCard({ match }: { match: any }) {
  return (
    <div className="surface rounded-2xl p-4 space-y-3">
      <div className="flex justify-between items-center"><h2 className="font-semibold">UEFA Champions League</h2><StatusPill status={match.status ?? "scheduled"} /></div>
      <div className="text-lg font-bold">{match.homeTeam?.shortName ?? "Atletico"} vs {match.awayTeam?.shortName ?? "Barcelona"}</div>
      <div className="text-sm text-muted">{match.status === "live" ? `${match.minute}' live` : "Starting soon"}</div>
      <Link href={`/match/${match.matchId}`} className="block text-center rounded-xl bg-accent text-black font-semibold py-3">Join live predictions</Link>
    </div>
  );
}
