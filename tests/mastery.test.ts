import { describe, expect, it } from "vitest";
import { scheduleReview, updateMastery } from "@/server/domain/mastery";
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
    expect(updateMastery(undefined, evaluation)).toMatchObject({
      knowledgeMastery: 20,
      recallConfidence: 15,
      independentCorrectCount: 1,
    });
  });

  it("çok zayıf konuyu aynı oturumda tekrar planlar", () => {
    const now = new Date("2026-07-26T10:00:00Z");
    const review = scheduleReview(20, now);
    expect(review.intervalDays).toBe(0);
    expect(review.dueAt.toISOString()).toBe("2026-07-26T10:20:00.000Z");
  });
});
