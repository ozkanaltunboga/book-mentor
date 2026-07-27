import type { Evaluation } from "./contracts";

export interface MasteryState {
  knowledgeMastery: number;
  recallConfidence: number;
  independentCorrectCount: number;
  criticalErrorCount: number;
}

export interface MasteryEvidence {
  questionId: string;
  assistanceLevel?: number;
  evaluation: Evaluation;
}

interface EvidenceImpact {
  knowledge: number;
  recall: number;
  independentCorrect: boolean;
}

const impacts: Record<Evaluation["classification"], EvidenceImpact | null> = {
  fully_correct: { knowledge: 22, recall: 15, independentCorrect: true },
  alternative_correct: { knowledge: 20, recall: 15, independentCorrect: true },
  partially_correct: { knowledge: 8, recall: -8, independentCorrect: false },
  critical_error: { knowledge: -12, recall: -8, independentCorrect: false },
  incorrect: { knowledge: -8, recall: -8, independentCorrect: false },
  uncertain: null,
};

function impactOf(evidence: MasteryEvidence): EvidenceImpact | null {
  const impact = impacts[evidence.evaluation.classification];
  if (!impact || !impact.independentCorrect || (evidence.assistanceLevel ?? 0) === 0) return impact;
  return {
    knowledge: Math.round(impact.knowledge / 2),
    recall: Math.round(impact.recall / 3),
    independentCorrect: false,
  };
}

export function calculateMasteryFromEvidence(evidence: MasteryEvidence[]): MasteryState {
  const bestByQuestion = new Map<string, MasteryEvidence>();
  const questionsWithCriticalError = new Set<string>();

  for (const item of evidence) {
    if (item.evaluation.classification === "critical_error") {
      questionsWithCriticalError.add(item.questionId);
    }
    const candidateImpact = impactOf(item);
    if (!candidateImpact) continue;
    const current = bestByQuestion.get(item.questionId);
    const currentImpact = current ? impactOf(current) : null;
    if (!currentImpact || candidateImpact.knowledge > currentImpact.knowledge) {
      bestByQuestion.set(item.questionId, item);
    }
  }

  let knowledgeMastery = 0;
  let recallConfidence = 0;
  let independentCorrectCount = 0;
  for (const best of bestByQuestion.values()) {
    const impact = impactOf(best);
    if (!impact) continue;
    knowledgeMastery += impact.knowledge;
    recallConfidence += impact.recall;
    independentCorrectCount += impact.independentCorrect ? 1 : 0;
  }

  return {
    knowledgeMastery: Math.max(0, Math.min(100, knowledgeMastery)),
    recallConfidence: Math.max(0, Math.min(100, recallConfidence)),
    independentCorrectCount,
    criticalErrorCount: questionsWithCriticalError.size,
  };
}

export function scheduleReview(mastery: number, now: Date): { dueAt: Date; intervalDays: number } {
  const intervalDays = mastery < 50 ? 0 : mastery < 70 ? 1 : mastery < 85 ? 3 : mastery < 95 ? 7 : 14;
  const dueAt = new Date(now);
  if (intervalDays === 0) dueAt.setMinutes(dueAt.getMinutes() + 20);
  else dueAt.setDate(dueAt.getDate() + intervalDays);
  return { dueAt, intervalDays };
}