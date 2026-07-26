import type { Evaluation } from "./contracts";

export interface MasteryState {
  knowledgeMastery: number;
  recallConfidence: number;
  independentCorrectCount: number;
  criticalErrorCount: number;
}

export function updateMastery(previous: MasteryState | undefined, evaluation: Evaluation): MasteryState {
  const current = previous ?? {
    knowledgeMastery: 0,
    recallConfidence: 0,
    independentCorrectCount: 0,
    criticalErrorCount: 0,
  };
  if (evaluation.classification === "uncertain") return current;

  const weight: Record<Evaluation["classification"], number> = {
    fully_correct: 22,
    alternative_correct: 20,
    partially_correct: 8,
    critical_error: -12,
    incorrect: -8,
    uncertain: 0,
  };
  const correct = ["fully_correct", "alternative_correct"].includes(evaluation.classification);
  return {
    knowledgeMastery: Math.max(0, Math.min(100, current.knowledgeMastery + weight[evaluation.classification])),
    recallConfidence: Math.max(0, Math.min(100, current.recallConfidence + (correct ? 15 : -8))),
    independentCorrectCount: current.independentCorrectCount + (correct ? 1 : 0),
    criticalErrorCount: current.criticalErrorCount + (evaluation.classification === "critical_error" ? 1 : 0),
  };
}

export function scheduleReview(mastery: number, now: Date): { dueAt: Date; intervalDays: number } {
  const intervalDays = mastery < 50 ? 0 : mastery < 70 ? 1 : mastery < 85 ? 3 : mastery < 95 ? 7 : 14;
  const dueAt = new Date(now);
  if (intervalDays === 0) dueAt.setMinutes(dueAt.getMinutes() + 20);
  else dueAt.setDate(dueAt.getDate() + intervalDays);
  return { dueAt, intervalDays };
}
