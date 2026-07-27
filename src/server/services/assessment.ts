import { desc, eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/server/db";
import {
  attempts,
  questions,
  reviewSchedules,
  topicMastery,
} from "@/server/db/schema";
import {
  evaluationSchema,
  parseReteachingOutput,
  rubricSchema,
} from "@/server/domain/contracts";
import { DomainError } from "@/server/domain/errors";
import { learningProvider } from "@/server/domain/local-provider";
import { calculateMasteryFromEvidence, scheduleReview } from "@/server/domain/mastery";

export async function evaluateAttempt(questionId: string, answer: string) {
  const question = await db.query.questions.findFirst({ where: eq(questions.id, questionId) });
  if (!question) throw new DomainError("QUESTION_NOT_FOUND", "Soru bulunamadı.", 404);
  const rubric = rubricSchema.parse(JSON.parse(question.rubricJson));
  const sourceIds = JSON.parse(question.sourceIdsJson) as string[];
  const previousAttempt = db.select({ evaluationJson: attempts.evaluationJson })
    .from(attempts)
    .where(eq(attempts.questionId, questionId))
    .orderBy(desc(attempts.createdAt))
    .limit(1)
    .get();
  const previousEvaluation = previousAttempt
    ? evaluationSchema.parse(JSON.parse(previousAttempt.evaluationJson))
    : null;
  const assistanceLevel = previousEvaluation
    && (previousEvaluation.nextAction === "hint" || previousEvaluation.nextAction === "reteach")
    ? 1
    : 0;
  const evaluation = evaluationSchema.parse(
    await learningProvider.evaluate({ answer, rubric, sourceIds }),
  );
  const needsReteaching = evaluation.nextAction === "hint" || evaluation.nextAction === "reteach";
  const reteaching = needsReteaching
    ? parseReteachingOutput(
      await learningProvider.createReteaching({ evaluation, rubric, sourceIds }),
      sourceIds,
    )
    : null;
  const now = new Date();
  const nowIso = now.toISOString();

  return db.transaction((tx) => {
    const current = tx.select().from(topicMastery)
      .where(eq(topicMastery.topicId, question.topicId)).get();
    const existingReview = tx.select().from(reviewSchedules)
      .where(eq(reviewSchedules.topicId, question.topicId)).get();

    tx.insert(attempts).values({
      id: randomUUID(),
      questionId,
      topicId: question.topicId,
      answer,
      assistanceLevel,
      evaluationJson: JSON.stringify(evaluation),
      createdAt: nowIso,
    }).run();

    const evidence = tx.select({
      questionId: attempts.questionId,
      assistanceLevel: attempts.assistanceLevel,
      evaluationJson: attempts.evaluationJson,
    }).from(attempts).where(eq(attempts.topicId, question.topicId)).all().map((item) => ({
      questionId: item.questionId,
      assistanceLevel: item.assistanceLevel,
      evaluation: evaluationSchema.parse(JSON.parse(item.evaluationJson)),
    }));
    const next = calculateMasteryFromEvidence(evidence);
    const masteryChanged = !current
      || current.knowledgeMastery !== next.knowledgeMastery
      || current.recallConfidence !== next.recallConfidence
      || current.independentCorrectCount !== next.independentCorrectCount
      || current.criticalErrorCount !== next.criticalErrorCount;
    const shouldReschedule = !existingReview || masteryChanged;
    const review = shouldReschedule
      ? scheduleReview(next.knowledgeMastery, now)
      : { dueAt: new Date(existingReview.dueAt), intervalDays: existingReview.intervalDays };
    const lastIndependentCorrectAt = next.independentCorrectCount > (current?.independentCorrectCount ?? 0)
      ? nowIso
      : current?.lastIndependentCorrectAt;

    tx.insert(topicMastery).values({
      id: current?.id ?? randomUUID(),
      topicId: question.topicId,
      contentProgress: 100,
      knowledgeMastery: next.knowledgeMastery,
      recallConfidence: next.recallConfidence,
      independentCorrectCount: next.independentCorrectCount,
      criticalErrorCount: next.criticalErrorCount,
      lastStudiedAt: nowIso,
      lastIndependentCorrectAt,
      updatedAt: nowIso,
    }).onConflictDoUpdate({
      target: topicMastery.topicId,
      set: {
        contentProgress: 100,
        knowledgeMastery: next.knowledgeMastery,
        recallConfidence: next.recallConfidence,
        independentCorrectCount: next.independentCorrectCount,
        criticalErrorCount: next.criticalErrorCount,
        lastStudiedAt: nowIso,
        lastIndependentCorrectAt,
        updatedAt: nowIso,
      },
    }).run();

    if (shouldReschedule) {
      tx.insert(reviewSchedules).values({
        id: existingReview?.id ?? randomUUID(),
        topicId: question.topicId,
        dueAt: review.dueAt.toISOString(),
        intervalDays: review.intervalDays,
        reason: evaluation.classification,
        updatedAt: nowIso,
      }).onConflictDoUpdate({
        target: reviewSchedules.topicId,
        set: {
          dueAt: review.dueAt.toISOString(),
          intervalDays: review.intervalDays,
          reason: evaluation.classification,
          updatedAt: nowIso,
        },
      }).run();
    }

    return {
      attempt: { assistanceLevel },
      evaluation,
      reteaching,
      mastery: next,
      review: { ...review, dueAt: review.dueAt.toISOString() },
    };
  });
}
