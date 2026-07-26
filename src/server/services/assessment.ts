import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/server/db";
import {
  attempts,
  questions,
  reviewSchedules,
  topicMastery,
} from "@/server/db/schema";
import { evaluationSchema, rubricSchema } from "@/server/domain/contracts";
import { DomainError } from "@/server/domain/errors";
import { learningProvider } from "@/server/domain/local-provider";
import { scheduleReview, updateMastery } from "@/server/domain/mastery";

export async function evaluateAttempt(questionId: string, answer: string) {
  const question = await db.query.questions.findFirst({ where: eq(questions.id, questionId) });
  if (!question) throw new DomainError("QUESTION_NOT_FOUND", "Soru bulunamadı.", 404);
  const rubric = rubricSchema.parse(JSON.parse(question.rubricJson));
  const sourceIds = JSON.parse(question.sourceIdsJson) as string[];
  const evaluation = evaluationSchema.parse(
    await learningProvider.evaluate({ answer, rubric, sourceIds }),
  );
  const current = await db.query.topicMastery.findFirst({
    where: eq(topicMastery.topicId, question.topicId),
  });
  const next = updateMastery(current ? {
    knowledgeMastery: current.knowledgeMastery,
    recallConfidence: current.recallConfidence,
    independentCorrectCount: current.independentCorrectCount,
    criticalErrorCount: current.criticalErrorCount,
  } : undefined, evaluation);
  const now = new Date();
  const review = scheduleReview(next.knowledgeMastery, now);

  db.transaction((tx) => {
    tx.insert(attempts).values({
      id: randomUUID(),
      questionId,
      topicId: question.topicId,
      answer,
      evaluationJson: JSON.stringify(evaluation),
      createdAt: now.toISOString(),
    }).run();
    tx.insert(topicMastery).values({
      id: current?.id ?? randomUUID(),
      topicId: question.topicId,
      contentProgress: 100,
      knowledgeMastery: next.knowledgeMastery,
      recallConfidence: next.recallConfidence,
      independentCorrectCount: next.independentCorrectCount,
      criticalErrorCount: next.criticalErrorCount,
      lastStudiedAt: now.toISOString(),
      lastIndependentCorrectAt:
        next.independentCorrectCount > (current?.independentCorrectCount ?? 0)
          ? now.toISOString()
          : current?.lastIndependentCorrectAt,
      updatedAt: now.toISOString(),
    }).onConflictDoUpdate({
      target: topicMastery.topicId,
      set: {
        contentProgress: 100,
        knowledgeMastery: next.knowledgeMastery,
        recallConfidence: next.recallConfidence,
        independentCorrectCount: next.independentCorrectCount,
        criticalErrorCount: next.criticalErrorCount,
        lastStudiedAt: now.toISOString(),
        lastIndependentCorrectAt:
          next.independentCorrectCount > (current?.independentCorrectCount ?? 0)
            ? now.toISOString()
            : current?.lastIndependentCorrectAt,
        updatedAt: now.toISOString(),
      },
    }).run();
    tx.insert(reviewSchedules).values({
      id: randomUUID(),
      topicId: question.topicId,
      dueAt: review.dueAt.toISOString(),
      intervalDays: review.intervalDays,
      reason: evaluation.classification,
      updatedAt: now.toISOString(),
    }).onConflictDoUpdate({
      target: reviewSchedules.topicId,
      set: {
        dueAt: review.dueAt.toISOString(),
        intervalDays: review.intervalDays,
        reason: evaluation.classification,
        updatedAt: now.toISOString(),
      },
    }).run();
  });

  return { evaluation, mastery: next, review: { ...review, dueAt: review.dueAt.toISOString() } };
}
