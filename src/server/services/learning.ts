import { and, eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { db } from "@/server/db";
import {
  concepts,
  lessons,
  questions,
  sourceReferences,
  topics,
} from "@/server/db/schema";
import { parseLessonOutput, parseQuestionOutput, type Source } from "@/server/domain/contracts";
import { DomainError } from "@/server/domain/errors";
import { learningProvider } from "@/server/domain/local-provider";

export async function getOrCreateLesson(topicId: string) {
  const topic = await db.query.topics.findFirst({ where: eq(topics.id, topicId) });
  if (!topic) throw new DomainError("TOPIC_NOT_FOUND", "Konu bulunamadı.", 404);

  const existingLesson = await db.query.lessons.findFirst({ where: eq(lessons.topicId, topicId) });
  if (existingLesson) {
    const question = await db.query.questions.findFirst({ where: eq(questions.lessonId, existingLesson.id) });
    return { topic, lesson: existingLesson, question, sources: await loadSources(topicId) };
  }

  const conceptRows = await db.select().from(concepts).where(eq(concepts.topicId, topicId));
  const sources = await loadSources(topicId);
  if (!sources.length) throw new DomainError("SOURCE_NOT_FOUND", "Bu konu için doğrulanabilir kaynak bulunamadı.", 422);
  const labels = conceptRows.map((item) => item.label);
  const allowedSourceIds = sources.map((source) => source.id);
  const lessonOutput = parseLessonOutput(
    await learningProvider.createLesson({ topicTitle: topic.title, concepts: labels, sources }),
    allowedSourceIds,
  );
  const questionOutput = parseQuestionOutput(
    await learningProvider.createQuestion({ topicTitle: topic.title, concepts: labels, sources }),
    allowedSourceIds,
  );
  const lessonId = randomUUID();
  const questionId = randomUUID();
  const now = new Date().toISOString();
  db.transaction((tx) => {
    tx.insert(lessons).values({
      id: lessonId,
      topicId,
      contractVersion: lessonOutput.version,
      objective: lessonOutput.objective,
      explanation: lessonOutput.explanation,
      example: lessonOutput.example,
      sourceIdsJson: JSON.stringify(lessonOutput.sourceIds),
      createdAt: now,
    }).run();
    tx.insert(questions).values({
      id: questionId,
      lessonId,
      topicId,
      prompt: questionOutput.prompt,
      rubricJson: JSON.stringify(questionOutput.rubric),
      sourceIdsJson: JSON.stringify(questionOutput.sourceIds),
      createdAt: now,
    }).run();
  });
  return {
    topic,
    lesson: await db.query.lessons.findFirst({ where: eq(lessons.id, lessonId) }),
    question: await db.query.questions.findFirst({ where: eq(questions.id, questionId) }),
    sources,
  };
}

async function loadSources(topicId: string): Promise<Source[]> {
  const rows = await db.select().from(sourceReferences)
    .where(and(eq(sourceReferences.topicId, topicId), eq(sourceReferences.relevance, sourceReferences.relevance)));
  return rows.map((row) => ({
    id: row.id,
    pageStart: row.pageStart,
    pageEnd: row.pageEnd,
    chapterTitle: row.chapterTitle,
    quote: row.quote,
  }));
}
