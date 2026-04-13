import { scenarios } from "@/lib/mocks/scenarios";
import { MatchEvent } from "@/lib/types/domain";

export function loadScenario(name: string): MatchEvent[] {
  return scenarios[name] ?? [];
}
