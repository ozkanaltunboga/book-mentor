import {
  evaluationSchema,
  type Evaluation,
  type LearningProvider,
  rubricSchema,
} from "./contracts";

const SYNONYMS: Record<string, string[]> = {
  önbellek: ["cache", "tampon"],
  bellek: ["memory", "hafıza"],
  hız: ["performans", "gecikme", "latency", "speed"],
  tekrar: ["yeniden", "yinelenen"],
  kaynak: ["referans", "dayanak"],
};

function normalize(value: string): string {
  return value.toLocaleLowerCase("tr").normalize("NFKD").replace(/[^\p{L}\p{N}\s]/gu, " ");
}

function matches(answer: string, term: string): boolean {
  const normalized = normalize(answer);
  const key = normalize(term).trim();
  const aliases = Object.entries(SYNONYMS)
    .find(([canonical]) => normalize(canonical).trim() === key)?.[1] ?? [];
  return normalized.includes(key) || aliases.some((alias) => normalized.includes(normalize(alias)));
}

export class LocalLearningProvider implements LearningProvider {
  async createLesson(input: Parameters<LearningProvider["createLesson"]>[0]) {
    const source = input.sources[0];
    if (!source) throw new Error("Kaynak olmadan ders üretilemez.");
    const sentences = source.quote.split(/(?<=[.!?])\s+/).filter(Boolean);
    return {
      version: "lesson.v1" as const,
      objective: `${input.topicTitle} konusunda ${input.concepts.slice(0, 3).join(", ")} kavramlarını açıklayabilmek.`,
      explanation: sentences.slice(0, 3).join(" "),
      example: sentences.slice(3, 5).join(" ") || `Bu kavramları sayfa ${source.pageStart}'deki açıklama üzerinden ilişkilendirin.`,
      sourceIds: input.sources.map((item) => item.id),
      confidence: 0.78,
    };
  }

  async createQuestion(input: Parameters<LearningProvider["createQuestion"]>[0]) {
    const expected = input.concepts.slice(0, Math.min(3, input.concepts.length));
    const rubric = rubricSchema.parse({
      version: "answer-rubric.v1",
      purpose: `${input.topicTitle} konusunun ana fikrini ve kavram ilişkilerini ölçmek`,
      expectedConcepts: expected,
      requiredConditions: [`En az ${Math.max(1, Math.ceil(expected.length * 0.6))} temel kavramı doğru ilişkilendirmek`],
      acceptedAlternatives: expected.flatMap((term) => SYNONYMS[term] ?? []),
      partialSignals: expected,
      criticalErrors: expected.map((term) => `${term} gereksizdir`),
      exampleAnswers: [`${input.topicTitle}, ${expected.join(", ")} kavramlarını birlikte açıklar.`],
      sourceIds: input.sources.map((item) => item.id),
    });
    return {
      version: "question.v1" as const,
      prompt: `${input.topicTitle} konusunun temel amacını kendi sözlerinizle açıklayın ve ana kavramların nasıl ilişkilendiğini belirtin.`,
      rubric,
      sourceIds: rubric.sourceIds,
      confidence: 0.76,
    };
  }

  async createReteaching(input: Parameters<LearningProvider["createReteaching"]>[0]) {
    const missingConcept = input.evaluation.missingPoints[0] ?? input.rubric.expectedConcepts[0];
    const acknowledgedPoints = input.evaluation.correctPoints;
    const hasCriticalError = input.evaluation.criticalErrors.length > 0;
    return {
      version: "reteaching.v1" as const,
      stage: 1 as const,
      acknowledgedPoints,
      hint: hasCriticalError
        ? `Yanıtındaki çelişkiyi giderirken ${missingConcept} kavramının kaynaktaki rolünü yeniden düşün.`
        : `Yanıtını ${missingConcept} kavramının rolünü düşünerek genişlet.`,
      retryPrompt: acknowledgedPoints.length
        ? "Doğru bulduğumuz kısmı koru ve ipucunu kullanarak yanıtını tamamla."
        : "İpucunu kullanarak kavramlar arasındaki ilişkiyi yeniden kur.",
      sourceIds: input.sourceIds,
      confidence: 0.78,
    };
  }

  async evaluate(input: Parameters<LearningProvider["evaluate"]>[0]): Promise<Evaluation> {
    const rubric = rubricSchema.parse(input.rubric);
    const answer = input.answer.trim();
    if (answer.length < 12) {
      return evaluationSchema.parse({
        version: "answer-evaluation.v1",
        classification: "uncertain",
        score: 0,
        correctPoints: [],
        missingPoints: rubric.expectedConcepts,
        incorrectPoints: [],
        criticalErrors: [],
        sourceScope: "book",
        confidence: 0.35,
        feedback: "Değerlendirebilmem için yanıtınızı biraz daha ayrıntılandırın.",
        nextAction: "clarify",
        sourceIds: input.sourceIds,
      });
    }

    const critical = rubric.criticalErrors.filter((error) => matches(answer, error));
    const correct = rubric.expectedConcepts.filter((concept) => matches(answer, concept));
    const missing = rubric.expectedConcepts.filter((concept) => !correct.includes(concept));
    const ratio = correct.length / rubric.expectedConcepts.length;
    const exactExample = rubric.exampleAnswers.some((example) => normalize(answer).includes(normalize(example)));
    const classification =
      critical.length ? "critical_error" :
      ratio >= 0.66 ? (exactExample ? "fully_correct" : "alternative_correct") :
      ratio >= 0.34 ? "partially_correct" : "incorrect";
    const score = critical.length ? Math.min(35, Math.round(ratio * 100)) : Math.round(ratio * 100);

    return evaluationSchema.parse({
      version: "answer-evaluation.v1",
      classification,
      score,
      correctPoints: correct,
      missingPoints: missing,
      incorrectPoints: [],
      criticalErrors: critical,
      sourceScope: "book",
      confidence: ratio === 0 ? 0.62 : 0.82,
      feedback:
        classification === "alternative_correct" ? "Kaynakla uyumlu, farklı ifadeler kullanan geçerli bir açıklama." :
        classification === "fully_correct" ? "Temel amaç ve kavram ilişkileri doğru." :
        classification === "partially_correct" ? `Doğru bir başlangıç; şu noktaları da ilişkilendirin: ${missing.join(", ")}.` :
        classification === "critical_error" ? "Yanıt doğru noktalar içeriyor ancak kritik bir çelişki var." :
        "Temel kavramlar henüz kaynakla uyumlu biçimde açıklanmadı.",
      nextAction:
        classification === "fully_correct" || classification === "alternative_correct" ? "advance" :
        classification === "partially_correct" ? "hint" : "reteach",
      sourceIds: input.sourceIds,
    });
  }
}

export const learningProvider: LearningProvider = new LocalLearningProvider();
