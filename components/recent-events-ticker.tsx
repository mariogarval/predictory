export function RecentEventsTicker({ events }: { events: any[] }) {
  return (
    <div className="surface rounded-xl p-3 overflow-x-auto">
      <div className="flex gap-2">{events.slice(-8).map((e) => <span key={e.id} className="text-xs whitespace-nowrap px-2 py-1 rounded-full bg-black/40 border border-border">{e.minute}' {e.type.replaceAll("_", " ")}</span>)}</div>
    </div>
  );
}
