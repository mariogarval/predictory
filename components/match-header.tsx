import { StatusPill } from "@/components/status-pill";

export function MatchHeader({ state }: { state: any }) {
  return (
    <div className="surface rounded-2xl p-4">
      <div className="flex justify-between mb-3"><StatusPill status={state.status} /><span className="text-sm text-muted">{state.minute}'</span></div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
        <div className="font-semibold">{state.homeTeam.shortName}</div>
        <div className="text-3xl font-black tracking-tight">{state.homeTeam.score} - {state.awayTeam.score}</div>
        <div className="font-semibold">{state.awayTeam.shortName}</div>
      </div>
    </div>
  );
}
