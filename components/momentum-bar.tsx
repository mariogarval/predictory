export function MomentumBar({ home = 0, away = 0 }: { home?: number; away?: number }) {
  const total = Math.max(1, home + away);
  const hp = (home / total) * 100;
  return (
    <div className="surface rounded-xl p-3">
      <div className="text-xs text-muted mb-2">Pressure</div>
      <div className="h-2 bg-black/40 rounded-full overflow-hidden flex"><div style={{ width: `${hp}%` }} className="bg-accent" /><div style={{ width: `${100 - hp}%` }} className="bg-warning" /></div>
    </div>
  );
}
