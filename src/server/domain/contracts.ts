import { z } from "zod";
import { DomainError } from "./errors";

const sourceIdsSchema = z.array(z.string().min(1)).min(1).refine(
  (sourceIds) => new Set(sourceIds).size === sourceIds.length,
  { message: "Kaynak kimlikleri tekrar edemez." },
);

export const sourceSchema = z.object({
  id: z.string().min(1),
  pageStart: z.number().int().positive(),
  pageEnd: z.number().int().positive(),
  chapterTitle: z.string().min(1),
  quote: z.string().min(1),
});

export const rubricSchema = z.object({
  version: z.literal("answer-rubric.v1"),
  purpose: z.string().min(1),
  expectedConcepts: z.array(z.string().min(1)).min(1),
  requiredConditions: z.array(z.string().min(1)),
  acceptedAlternatives: z.array(z.string().min(1)),
  partialSignals: z.array(z.string().min(1)),
  criticalErrors: z.array(z.string().min(1)),
  exampleAnswers: z.array(z.string().min(1)).min(1),
  sourceIds: sourceIdsSchema,
});

export const evaluationSchema = z.object({
  version: z.literal("answer-evaluation.v1"),
  classification: z.enum([
    "fully_correct",
    "alternative_correct",
    "partially_correct",
    "critical_error",
    "incorrect",
    "uncertain",
  ]),
  score: z.number().min(0).max(100),
  correctPoints: z.array(z.string()),
  missingPoints: z.array(z.string()),
  incorrectPoints: z.array(z.string()),
  criticalErrors: z.array(z.string()),
  sourceScope: z.enum(["book", "general_knowledge", "book_and_general_knowledge"]),
  confidence: z.number().min(0).max(1),
  feedback: z.string().min(1),
  nextAction: z.enum(["advance", "hint", "reteach", "clarify"]),
  sourceIds: sourceIdsSchema,
});

export const reteachingOutputSchema = z.object({
  version: z.literal("reteaching.v1"),
  stage: z.literal(1),
  acknowledgedPoints: z.array(z.string().min(1)),
  hint: z.string().min(1),
  retryPrompt: z.string().min(1),
  sourceIds: sourceIdsSchema,
  confidence: z.number().min(0).max(1),
});

export const lessonOutputSchema = z.object({
  version: z.literal("lesson.v1"),
  objective: z.string().min(1),
  explanation: z.string().min(1),
  example: z.string().min(1),
  sourceIds: sourceIdsSchema,
  confidence: z.number().min(0).max(1),
});

function sameSourceIds(left: string[], right: string[]): boolean {
  if (left.length !== right.length) return false;
  const rightSet = new Set(right);
  return left.every((sourceId) => rightSet.has(sourceId));
}

export const questionOutputSchema = z.object({
  version: z.literal("question.v1"),
  prompt: z.string().min(1),
  rubric: rubricSchema,
  sourceIds: sourceIdsSchema,
  confidence: z.number().min(0).max(1),
}).superRefine((output, context) => {
  if (!sameSourceIds(output.sourceIds, output.rubric.sourceIds)) {
    context.addIssue({
      code: "custom",
      message: "Soru ve rubrik aynı kaynak kimliklerini kullanmalıdır.",
      path: ["sourceIds"],
    });
  }
});

export type Rubric = z.infer<typeof rubricSchema>;
export type Evaluation = z.infer<typeof evaluationSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type LessonOutput = z.infer<typeof lessonOutputSchema>;
export type QuestionOutput = z.infer<typeof questionOutputSchema>;
export type ReteachingOutput = z.infer<typeof reteachingOutputSchema>;

function hasOnlyAllowedSources(sourceIds: string[], allowedSourceIds: string[]): boolean {
  const allowed = new Set(allowedSourceIds);
  return sourceIds.every((sourceId) => allowed.has(sourceId));
}

function invalidProviderOutput(): DomainError {
  return new DomainError(
    "INVALID_PROVIDER_OUTPUT",
    "Öğrenme sağlayıcısı geçersiz yapılandırılmış çıktı döndürdü.",
    502,
  );
}

export function parseLessonOutput(value: unknown, allowedSourceIds: string[]): LessonOutput {
  const result = lessonOutputSchema.safeParse(value);
  if (!result.success || !hasOnlyAllowedSources(result.data.sourceIds, allowedSourceIds)) {
    throw invalidProviderOutput();
  }
  return result.data;
}

export function parseQuestionOutput(value: unknown, allowedSourceIds: string[]): QuestionOutput {
  const result = questionOutputSchema.safeParse(value);
  if (!result.success || !hasOnlyAllowedSources(result.data.sourceIds, allowedSourceIds)) {
    throw invalidProviderOutput();
  }
  return result.data;
}

export function parseReteachingOutput(value: unknown, allowedSourceIds: string[]): ReteachingOutput {
  const result = reteachingOutputSchema.safeParse(value);
  if (!result.success || !hasOnlyAllowedSources(result.data.sourceIds, allowedSourceIds)) {
    throw invalidProviderOutput();
  }
  return result.data;
}

export interface LearningProvider {
  createLesson(input: { topicTitle: string; concepts: string[]; sources: Source[] }): Promise<LessonOutput>;
  createQuestion(input: { topicTitle: string; concepts: string[]; sources: Source[] }): Promise<QuestionOutput>;
  evaluate(input: { answer: string; rubric: Rubric; sourceIds: string[] }): Promise<Evaluation>;
  createReteaching(input: { evaluation: Evaluation; rubric: Rubric; sourceIds: string[] }): Promise<ReteachingOutput>;
}
