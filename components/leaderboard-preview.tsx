export function LeaderboardPreview({ rows }: { rows: any[] }) {
  return (
    <div className="surface rounded-xl p-3">
      <div className="text-xs text-muted mb-2">Leaderboard</div>
      <div className="space-y-1 text-sm">{rows.slice(0,5).map((r, i) => <div key={r.userId} className="flex justify-between"><span>#{i+1} {r.userId}</span><b>{r.points}</b></div>)}</div>
    </div>
  );
}
