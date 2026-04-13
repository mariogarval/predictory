"use client";

import { useMemo, useState } from "react";

export function PredictionCard({ prediction, matchId }: { prediction: any; matchId: string }) {
  const [pending, setPending] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const left = useMemo(() => Math.max(0, Math.floor((new Date(prediction.resolveBy).getTime() - Date.now()) / 1000)), [prediction.resolveBy]);

  async function answer(optionId: string) {
    setPending(true);
    setPicked(optionId);
    await fetch(`/api/match/${matchId}/predictions/${prediction.id}/answer`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ userId: "guest", optionId }) });
    setPending(false);
  }

  return (
    <div className="surface rounded-2xl p-4 space-y-3 animate-in fade-in duration-500">
      <div className="flex justify-between text-xs text-muted"><span>Live prompt</span><span>{left}s</span></div>
      <div className="text-lg font-bold leading-tight">{prediction.text}</div>
      <div className="grid gap-2">
        {prediction.options.map((o: any) => (
          <button key={o.id} disabled={pending || prediction.status !== "active"} onClick={() => answer(o.id)} className={`rounded-xl px-4 py-3 text-left font-semibold border border-border active:scale-[0.99] ${picked===o.id?"bg-accent text-black":"bg-black/30 hover:bg-black/50"}`}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
