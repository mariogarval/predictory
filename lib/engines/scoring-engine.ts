import { LeaderboardEntry, Prediction, UserAnswer } from "@/lib/types/domain";

export function scorePrediction(prediction: Prediction, answers: UserAnswer[], leaderboard: Map<string, LeaderboardEntry>) {
  if (prediction.status !== "resolved") return;
  for (const a of answers.filter((x) => x.predictionId === prediction.id)) {
    const curr = leaderboard.get(a.userId) ?? { userId: a.userId, points: 0, correct: 0, incorrect: 0, streak: 0 };
    const correct = a.optionId === prediction.resultOptionId;
    if (correct) {
      curr.correct += 1;
      curr.streak += 1;
      curr.points += 10 + (curr.streak > 1 ? 2 : 0);
    } else {
      curr.incorrect += 1;
      curr.streak = 0;
      curr.points = Math.max(0, curr.points - 2);
    }
    leaderboard.set(a.userId, curr);
  }
}
