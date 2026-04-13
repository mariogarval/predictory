export function PointsStreakBar({ entry }: { entry?: any }) {
  return <div className="surface rounded-xl px-3 py-2 text-sm flex gap-4"><span>Points: <b>{entry?.points ?? 0}</b></span><span>Streak: <b>{entry?.streak ?? 0}</b></span></div>;
}
