import { describe, expect, it } from "vitest";
import { LocalLearningProvider } from "@/server/domain/local-provider";
import type { Rubric } from "@/server/domain/contracts";

const rubric: Rubric = {
  version: "answer-rubric.v1",
  purpose: "Önbelleğin amacını ölç",
  expectedConcepts: ["önbellek", "hız", "bellek"],
  requiredConditions: ["Kavramları ilişkilendir"],
  acceptedAlternatives: ["cache", "performans", "memory"],
  partialSignals: ["önbellek"],
  criticalErrors: ["önbellek gereksizdir"],
  exampleAnswers: ["Önbellek hız için bellekte veri tutar."],
  sourceIds: ["source-1"],
};

describe("rubrik tabanlı değerlendirme", () => {
  const provider = new LocalLearningProvider();

  it("farklı ama geçerli cevabı alternatif doğru kabul eder", async () => {
    const result = await provider.evaluate({
      answer: "Cache, tekrar kullanılan veriyi memory içinde tutarak performans ve gecikmeyi iyileştirir.",
      rubric,
      sourceIds: ["source-1"],
    });
    expect(result.classification).toBe("alternative_correct");
    expect(result.score).toBe(100);
  });

  it("kısa ve belirsiz cevapta kesin hüküm vermez", async () => {
    const result = await provider.evaluate({ answer: "Evet.", rubric, sourceIds: ["source-1"] });
    expect(result.classification).toBe("uncertain");
    expect(result.nextAction).toBe("clarify");
  });
});
