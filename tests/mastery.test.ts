import { describe, expect, it } from "vitest";
import { calculateMasteryFromEvidence, scheduleReview } from "@/server/domain/mastery";
import type { Evaluation } from "@/server/domain/contracts";

const evaluation: Evaluation = {
  version: "answer-evaluation.v1",
  classification: "alternative_correct",
  score: 90,
  correctPoints: ["önbellek"],
  missingPoints: [],
  incorrectPoints: [],
  criticalErrors: [],
  sourceScope: "book",
  confidence: 0.9,
  feedback: "Geçerli alternatif.",
  nextAction: "advance",
  sourceIds: ["source-1"],
};

describe("hâkimiyet ve tekrar", () => {
  it("bağımsız alternatif doğru cevabı hâkimiyete işler", () => {
    expect(calculateMasteryFromEvidence([
      { questionId: "question-1", evaluation },
    ])).toMatchObject({
      knowledgeMastery: 20,
      recallConfidence: 15,
      independentCorrectCount: 1,
    });
  });

  it("aynı sorunun tekrar gönderimini yeni öğrenme kanıtı saymaz", () => {
    expect(calculateMasteryFromEvidence([
      { questionId: "question-1", evaluation },
      { questionId: "question-1", evaluation },
      { questionId: "question-1", evaluation },
    ])).toMatchObject({
      knowledgeMastery: 20,
      recallConfidence: 15,
      independentCorrectCount: 1,
    });
  });

  it("aynı sorudaki daha iyi cevabı önceki zayıf kanıtın yerine geçirir", () => {
    const incorrect: Evaluation = {
      ...evaluation,
      classification: "incorrect",
      score: 0,
      correctPoints: [],
      missingPoints: ["önbellek"],
      feedback: "Henüz doğru değil.",
      nextAction: "reteach",
    };
    expect(calculateMasteryFromEvidence([
      { questionId: "question-1", evaluation: incorrect },
      { questionId: "question-1", evaluation },
    ])).toMatchObject({
      knowledgeMastery: 20,
      recallConfidence: 15,
      independentCorrectCount: 1,
    });
  });

  it("farklı sorulardan gelen bağımsız doğru kanıtları biriktirir", () => {
    expect(calculateMasteryFromEvidence([
      { questionId: "question-1", evaluation },
      { questionId: "question-2", evaluation },
    ])).toMatchObject({
      knowledgeMastery: 40,
      recallConfidence: 30,
      independentCorrectCount: 2,
    });
  });

  it("çok zayıf konuyu aynı oturumda tekrar planlar", () => {
    const now = new Date("2026-07-26T10:00:00Z");
    const review = scheduleReview(20, now);
    expect(review.intervalDays).toBe(0);
    expect(review.dueAt.toISOString()).toBe("2026-07-26T10:20:00.000Z");
  });
});
