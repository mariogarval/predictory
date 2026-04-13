export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = { live: "bg-success/20 text-success", halftime: "bg-warning/20 text-warning", finished: "bg-muted/20 text-muted", scheduled: "bg-accent/20 text-accent" };
  return <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${map[status] ?? map.scheduled}`}>{status.toUpperCase()}</span>;
}
