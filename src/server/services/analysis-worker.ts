import { eq, inArray } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import { db } from "@/server/db";
import {
  bookFiles,
  bookPages,
  books,
  chapters,
  concepts,
  sourceReferences,
  topics,
} from "@/server/db/schema";
import { analyzePages } from "@/server/domain/analysis";
import { DomainError } from "@/server/domain/errors";
import { extractPdfPages } from "@/server/domain/pdf";

type AnalysisStage =
  | "queued"
  | "validating"
  | "extracting"
  | "structuring"
  | "indexing"
  | "finalizing"
  | "completed"
  | "failed";

interface WorkerState {
  initialized: boolean;
  running: boolean;
  pending: Set<string>;
  cancelled: Set<string>;
}

const workerGlobal = globalThis as unknown as { bookmentorAnalysisWorker?: WorkerState };
const state = workerGlobal.bookmentorAnalysisWorker ?? {
  initialized: false,
  running: false,
  pending: new Set<string>(),
  cancelled: new Set<string>(),
};
workerGlobal.bookmentorAnalysisWorker = state;

async function updateStage(bookId: string, stage: AnalysisStage, progress: number) {
  await db.update(books).set({
    status: stage === "failed" ? "failed" : stage === "completed" ? "completed" : "processing",
    analysisStage: stage,
    analysisProgress: progress,
    updatedAt: new Date().toISOString(),
  }).where(eq(books.id, bookId));
}

function assertNotCancelled(bookId: string) {
  if (state.cancelled.has(bookId)) {
    throw new DomainError("ANALYSIS_CANCELLED", "Analiz iptal edildi.");
  }
}

async function processBook(bookId: string) {
  const book = await db.query.books.findFirst({ where: eq(books.id, bookId) });
  if (!book || book.status === "completed") return;
  const file = await db.query.bookFiles.findFirst({ where: eq(bookFiles.bookId, bookId) });
  if (!file) throw new DomainError("BOOK_FILE_NOT_FOUND", "Kitabın kaynak PDF dosyası bulunamadı.", 404);

  const startedAt = new Date().toISOString();
  await db.update(books).set({
    status: "processing",
    analysisStage: "validating",
    analysisProgress: 5,
    errorCode: null,
    processingStartedAt: startedAt,
    completedAt: null,
    updatedAt: startedAt,
  }).where(eq(books.id, bookId));

  try {
    assertNotCancelled(bookId);
    await updateStage(bookId, "extracting", 15);
    const bytes = new Uint8Array(await fs.readFile(file.storagePath));
    const pages = await extractPdfPages(bytes);

    assertNotCancelled(bookId);
    await updateStage(bookId, "structuring", 55);
    const analysis = analyzePages(pages);

    assertNotCancelled(bookId);
    await updateStage(bookId, "indexing", 72);
    db.transaction((tx) => {
      tx.delete(bookPages).where(eq(bookPages.bookId, bookId)).run();
      tx.delete(chapters).where(eq(chapters.bookId, bookId)).run();
      pages.forEach((text, index) => {
        tx.insert(bookPages).values({
          id: randomUUID(),
          bookId,
          analysisVersion: book.analysisVersion,
          pageNumber: index + 1,
          text,
          charCount: text.length,
        }).run();
      });
      analysis.forEach((item) => {
        const chapterId = randomUUID();
        const topicId = randomUUID();
        tx.insert(chapters).values({
          id: chapterId,
          bookId,
          analysisVersion: book.analysisVersion,
          title: item.title,
          orderIndex: item.orderIndex,
          startPage: item.startPage,
          endPage: item.endPage,
          confidence: item.confidence,
        }).run();
        tx.insert(topics).values({
          id: topicId,
          bookId,
          chapterId,
          analysisVersion: book.analysisVersion,
          title: item.topic.title,
          orderIndex: item.orderIndex,
          estimatedMinutes: item.topic.estimatedMinutes,
          difficulty: item.topic.difficulty,
        }).run();
        item.topic.concepts.forEach((label, conceptIndex) => {
          tx.insert(concepts).values({
            id: randomUUID(),
            topicId,
            label,
            importance: Math.max(0.5, 1 - conceptIndex * 0.1),
          }).run();
        });
        tx.insert(sourceReferences).values({
          id: randomUUID(),
          bookId,
          topicId,
          pageStart: item.startPage,
          pageEnd: item.endPage,
          chapterTitle: item.title,
          quote: item.topic.quote,
          relevance: item.confidence,
        }).run();
      });
    });

    assertNotCancelled(bookId);
    await updateStage(bookId, "finalizing", 92);
    const completedAt = new Date().toISOString();
    await db.update(books).set({
      status: "completed",
      analysisStage: "completed",
      analysisProgress: 100,
      pageCount: pages.length,
      errorCode: null,
      completedAt,
      updatedAt: completedAt,
    }).where(eq(books.id, bookId));
  } catch (error) {
    if (state.cancelled.has(bookId)) return;
    const code = error instanceof DomainError ? error.code : "ANALYSIS_FAILED";
    await db.update(books).set({
      status: "failed",
      analysisStage: "failed",
      errorCode: code,
      updatedAt: new Date().toISOString(),
    }).where(eq(books.id, bookId));
    console.error("BookMentor analysis failed", { bookId, code });
  }
}

async function drainQueue() {
  if (state.running) return;
  state.running = true;
  try {
    while (state.pending.size) {
      const bookId = state.pending.values().next().value as string;
      state.pending.delete(bookId);
      try {
        await processBook(bookId);
      } catch (error) {
        const code = error instanceof DomainError ? error.code : "ANALYSIS_FAILED";
        await db.update(books).set({
          status: "failed",
          analysisStage: "failed",
          errorCode: code,
          updatedAt: new Date().toISOString(),
        }).where(eq(books.id, bookId));
        console.error("BookMentor analysis worker failed", { bookId, code });
      }
      state.cancelled.delete(bookId);
    }
  } finally {
    state.running = false;
  }
}

export async function ensureAnalysisWorker() {
  if (!state.initialized) {
    state.initialized = true;
    const interrupted = await db.select({ id: books.id }).from(books).where(
      inArray(books.status, ["pending", "processing"]),
    );
    interrupted.forEach(({ id }) => state.pending.add(id));
  }
  queueMicrotask(() => void drainQueue());
}

export async function enqueueBookAnalysis(bookId: string) {
  await ensureAnalysisWorker();
  state.cancelled.delete(bookId);
  state.pending.add(bookId);
  queueMicrotask(() => void drainQueue());
}

export function cancelBookAnalysis(bookId: string) {
  state.pending.delete(bookId);
  state.cancelled.add(bookId);
}
