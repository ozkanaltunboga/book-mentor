import { z } from "zod";

export const sourceSchema = z.object({
  id: z.string(),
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
  sourceIds: z.array(z.string()).min(1),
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
  sourceIds: z.array(z.string()).min(1),
});

export type Rubric = z.infer<typeof rubricSchema>;
export type Evaluation = z.infer<typeof evaluationSchema>;
export type Source = z.infer<typeof sourceSchema>;

export interface LessonOutput {
  version: "lesson.v1";
  objective: string;
  explanation: string;
  example: string;
  sourceIds: string[];
  confidence: number;
}

export interface QuestionOutput {
  version: "question.v1";
  prompt: string;
  rubric: Rubric;
  sourceIds: string[];
  confidence: number;
}

export interface LearningProvider {
  createLesson(input: { topicTitle: string; concepts: string[]; sources: Source[] }): Promise<LessonOutput>;
  createQuestion(input: { topicTitle: string; concepts: string[]; sources: Source[] }): Promise<QuestionOutput>;
  evaluate(input: { answer: string; rubric: Rubric; sourceIds: string[] }): Promise<Evaluation>;
}
