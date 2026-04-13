import { MatchEvent, Prediction } from "@/lib/types/domain";

export function resolvePredictions(active: Prediction[], events: MatchEvent[], nowIso = new Date().toISOString()) {
  return active.map((p) => {
    const created = new Date(p.createdAt).getTime();
    const deadline = new Date(p.resolveBy).getTime();
    const now = new Date(nowIso).getTime();
    const windowEvents = events.filter((e) => {
      const t = new Date(e.timestamp).getTime();
      return t >= created && t <= Math.min(deadline, now);
    });

    const firstByType = (type: string) => windowEvents.find((e) => e.type === type);
    if (p.templateType === "shot_next_2m") {
      const hit = windowEvents.find((e) => ["shot", "shot_on_target"].includes(e.type));
      if (hit || now >= deadline) return { ...p, status: "resolved", resultOptionId: hit ? "yes" : "no", resultReason: hit ? `Shot at ${hit.minute}'` : "No shot in window" };
    }
    if (p.templateType === "foul_next_60s") {
      const hit = firstByType("foul");
      if (hit || now >= deadline) return { ...p, status: "resolved", resultOptionId: hit ? "yes" : "no", resultReason: hit ? `Foul at ${hit.minute}'` : "No foul in window" };
    }
    if (p.templateType === "next_corner_team") {
      const hit = firstByType("corner");
      if (hit || now >= deadline) return { ...p, status: "resolved", resultOptionId: hit?.teamSide ?? "none", resultReason: hit ? `Corner by ${hit.teamSide}` : "No corner in window" };
    }
    if (p.templateType === "next_yellow_team") {
      const hit = firstByType("yellow_card");
      if (hit || now >= deadline) return { ...p, status: "resolved", resultOptionId: hit?.teamSide ?? "none", resultReason: hit ? `Yellow card: ${hit.teamSide}` : "No yellow card in window" };
    }
    return { ...p, status: now >= new Date(p.lockAt).getTime() ? "locked" : p.status };
  });
}
