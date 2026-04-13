export type TeamSide = "home" | "away";
export type MatchStatus = "scheduled" | "live" | "halftime" | "finished" | "paused";

export type MatchEventType =
  | "shot"
  | "shot_on_target"
  | "corner"
  | "foul"
  | "yellow_card"
  | "red_card"
  | "goal"
  | "dangerous_attack"
  | "substitution"
  | "period_start"
  | "period_end"
  | "other";

export type MatchEvent = {
  id: string;
  type: MatchEventType;
  teamSide?: TeamSide;
  minute: number;
  second?: number;
  timestamp: string;
  playerName?: string;
  raw?: unknown;
};

export type NormalizedMatchState = {
  matchId: string;
  competition?: string;
  status: MatchStatus;
  minute: number;
  period: number;
  homeTeam: { id: string; name: string; shortName: string; score: number; crest?: string };
  awayTeam: { id: string; name: string; shortName: string; score: number; crest?: string };
  stats: {
    homeCorners?: number;
    awayCorners?: number;
    homeShots?: number;
    awayShots?: number;
    homeYellowCards?: number;
    awayYellowCards?: number;
    possessionHome?: number;
    possessionAway?: number;
  };
  recentEvents: MatchEvent[];
  momentum?: { home: number; away: number };
  lastUpdatedAt: string;
};

export type PredictionOption = { id: string; label: string };
export type PredictionTemplateType = "shot_next_2m" | "next_corner_team" | "foul_next_60s" | "next_yellow_team";

export type Prediction = {
  id: string;
  matchId: string;
  templateType: PredictionTemplateType;
  text: string;
  options: PredictionOption[];
  createdAt: string;
  lockAt: string;
  resolveBy: string;
  status: "active" | "locked" | "resolved" | "expired" | "canceled";
  confidence: number;
  generationReason: string;
  basedOnEventIds: string[];
  resultOptionId?: string;
  resultReason?: string;
};

export type UserAnswer = { id: string; userId: string; predictionId: string; optionId: string; answeredAt: string };
export type LeaderboardEntry = { userId: string; points: number; correct: number; incorrect: number; streak: number };
