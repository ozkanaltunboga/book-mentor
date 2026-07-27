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

  it("ders ve soruyu yalnızca getirilen kaynağa bağlar", async () => {
    const source = {
      id: "source-1",
      pageStart: 4,
      pageEnd: 4,
      chapterTitle: "Cache Temelleri",
      quote: "Önbellek tekrar kullanılan veriyi hızlandırır. Bellek erişim gecikmesini azaltır. Sistem ölçülmelidir. Katalog örneği sık okunan veriyi saklar.",
    };
    const lesson = await provider.createLesson({
      topicTitle: "Cache Temelleri",
      concepts: ["önbellek", "hız", "bellek"],
      sources: [source],
    });
    const question = await provider.createQuestion({
      topicTitle: "Cache Temelleri",
      concepts: ["önbellek", "hız", "bellek"],
      sources: [source],
    });
    expect(lesson.sourceIds).toEqual(["source-1"]);
    expect(question.rubric.sourceIds).toEqual(["source-1"]);
  });

  it("ilk eksik cevap için doğru kısmı koruyan küçük ipucu üretir", async () => {
    const support = await provider.createReteaching({
      evaluation: {
        version: "answer-evaluation.v1",
        classification: "partially_correct",
        score: 34,
        correctPoints: ["önbellek"],
        missingPoints: ["hız", "bellek"],
        incorrectPoints: [],
        criticalErrors: [],
        sourceScope: "book",
        confidence: 0.82,
        feedback: "Doğru bir başlangıç.",
        nextAction: "hint",
        sourceIds: ["source-1"],
      },
      rubric,
      sourceIds: ["source-1"],
    });
    expect(support).toMatchObject({
      version: "reteaching.v1",
      stage: 1,
      acknowledgedPoints: ["önbellek"],
      sourceIds: ["source-1"],
    });
    expect(support.hint).toContain("hız");
  });

  it("tam, kısmi, yanlış ve kritik cevap yollarını rubrikten ayırır", async () => {
    const answers = [
      ["Önbellek hız için bellekte veri tutar.", "fully_correct"],
      ["Bu açıklama kavramlarla hiçbir ilişki kurmuyor.", "incorrect"],
      ["Önbellek gereksizdir ama hız ve bellek ile ilişkilidir.", "critical_error"],
    ] as const;
    for (const [answer, classification] of answers) {
      const result = await provider.evaluate({ answer, rubric, sourceIds: ["source-1"] });
      expect(result.classification).toBe(classification);
    }
    const partial = await provider.evaluate({
      answer: "Cache tekrar kullanılan veriyi tutar.",
      rubric: { ...rubric, expectedConcepts: ["önbellek", "hız"] },
      sourceIds: ["source-1"],
    });
    expect(partial.classification).toBe("partially_correct");
  });

  it("tek cümleli derste kaynak sayfasını örnek olarak korur ve kaynaksız dersi reddeder", async () => {
    const input = {
      topicTitle: "Cache",
      concepts: ["önbellek"],
      sources: [{
        id: "source-1",
        pageStart: 8,
        pageEnd: 8,
        chapterTitle: "Cache",
        quote: "Önbellek erişimi hızlandırır.",
      }],
    };
    const lesson = await provider.createLesson(input);
    expect(lesson.example).toContain("sayfa 8");
    await expect(provider.createLesson({ ...input, sources: [] })).rejects.toThrow("Kaynak olmadan");
  });

  it("kritik hatada çelişkiyi işaretleyen ve doğru noktası yokken yeniden kurduran ipucu verir", async () => {
    const support = await provider.createReteaching({
      evaluation: {
        version: "answer-evaluation.v1",
        classification: "critical_error",
        score: 0,
        correctPoints: [],
        missingPoints: [],
        incorrectPoints: [],
        criticalErrors: ["önbellek gereksizdir"],
        sourceScope: "book",
        confidence: 0.82,
        feedback: "Kritik çelişki var.",
        nextAction: "reteach",
        sourceIds: ["source-1"],
      },
      rubric,
      sourceIds: ["source-1"],
    });
    expect(support.hint).toContain("çelişki");
    expect(support.retryPrompt).toContain("yeniden kur");
  });
});
