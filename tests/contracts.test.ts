import { describe, expect, it } from "vitest";
import {
  evaluationSchema,
  lessonOutputSchema,
  parseLessonOutput,
  parseQuestionOutput,
  parseReteachingOutput,
  questionOutputSchema,
  reteachingOutputSchema,
  rubricSchema,
} from "@/server/domain/contracts";

const rubric = rubricSchema.parse({
  version: "answer-rubric.v1",
  purpose: "Ana fikri ölçmek",
  expectedConcepts: ["önbellek"],
  requiredConditions: ["Kavramı amacına bağlamak"],
  acceptedAlternatives: ["cache"],
  partialSignals: ["bellek"],
  criticalErrors: ["önbellek gereksizdir"],
  exampleAnswers: ["Önbellek tekrar kullanılan veriye erişimi hızlandırır."],
  sourceIds: ["source-1"],
});

const lessonOutput = {
  version: "lesson.v1",
  objective: "Önbelleğin amacını açıklamak",
  explanation: "Önbellek tekrar kullanılan veriye erişimi hızlandırır.",
  example: "Sık okunan veriyi bellekte tutmak buna örnektir.",
  sourceIds: ["source-1"],
  confidence: 0.82,
};

const questionOutput = {
  version: "question.v1",
  prompt: "Önbelleğin temel amacını açıklayın.",
  rubric,
  sourceIds: ["source-1"],
  confidence: 0.8,
};

const reteachingOutput = {
  version: "reteaching.v1",
  stage: 1,
  acknowledgedPoints: ["önbellek"],
  hint: "Yanıtını hız kavramının rolünü düşünerek genişlet.",
  retryPrompt: "Yanıtını ipucunu kullanarak tamamla.",
  sourceIds: ["source-1"],
  confidence: 0.78,
};

describe("yapılandırılmış model çıktısı", () => {
  it("geçersiz değerlendirme sınıfını ilerleme katmanına geçirmez", () => {
    expect(() => evaluationSchema.parse({
      version: "answer-evaluation.v1",
      classification: "looks_good",
      score: 100,
    })).toThrow();
  });

  it("geçerli ders ve soru çıktılarını çalışma zamanında doğrular", () => {
    expect(lessonOutputSchema.parse(lessonOutput)).toEqual(lessonOutput);
    expect(questionOutputSchema.parse(questionOutput)).toEqual(questionOutput);
  });

  it("boş kaynaklı veya sınır dışı güven puanlı ders çıktısını reddeder", () => {
    expect(() => lessonOutputSchema.parse({
      ...lessonOutput,
      sourceIds: [],
      confidence: 1.2,
    })).toThrow();
  });

  it("soru ve rubrik kaynak kimlikleri uyuşmadığında çıktıyı reddeder", () => {
    expect(() => questionOutputSchema.parse({
      ...questionOutput,
      sourceIds: ["source-2"],
    })).toThrow();
  });

  it("sağlayıcının getirilmeyen bir kaynağı derse eklemesini engeller", () => {
    expect(() => parseLessonOutput({
      ...lessonOutput,
      sourceIds: ["invented-source"],
    }, ["source-1"])).toThrowError(expect.objectContaining({
      code: "INVALID_PROVIDER_OUTPUT",
    }));
  });

  it("sağlayıcının getirilmeyen bir kaynağı soruya eklemesini engeller", () => {
    expect(() => parseQuestionOutput({
      ...questionOutput,
      rubric: { ...rubric, sourceIds: ["invented-source"] },
      sourceIds: ["invented-source"],
    }, ["source-1"])).toThrowError(expect.objectContaining({
      code: "INVALID_PROVIDER_OUTPUT",
    }));
  });

  it("izinli kaynaklı ders ve soru çıktılarını güvenli ayrıştırır", () => {
    expect(parseLessonOutput(lessonOutput, ["source-1"])).toEqual(lessonOutput);
    expect(parseQuestionOutput(questionOutput, ["source-1"])).toEqual(questionOutput);
  });

  it("şema dışı provider çıktılarını domain hatasına dönüştürür", () => {
    expect(() => parseLessonOutput({
      ...lessonOutput,
      confidence: 2,
    }, ["source-1"])).toThrowError(expect.objectContaining({
      code: "INVALID_PROVIDER_OUTPUT",
    }));
    expect(() => parseQuestionOutput({
      ...questionOutput,
      version: "question.v2",
    }, ["source-1"])).toThrowError(expect.objectContaining({
      code: "INVALID_PROVIDER_OUTPUT",
    }));
  });

  it("ilk yeniden öğretim desteğini kaynak ve aşama sınırıyla doğrular", () => {
    expect(reteachingOutputSchema.parse(reteachingOutput)).toEqual(reteachingOutput);
    expect(parseReteachingOutput(reteachingOutput, ["source-1"])).toEqual(reteachingOutput);
    expect(() => parseReteachingOutput({
      ...reteachingOutput,
      stage: 2,
      sourceIds: ["invented-source"],
    }, ["source-1"])).toThrowError(expect.objectContaining({
      code: "INVALID_PROVIDER_OUTPUT",
    }));
  });
});