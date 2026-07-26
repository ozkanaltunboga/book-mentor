import { and, asc, desc, eq } from "drizzle-orm";
import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { db } from "@/server/db";
import {
  bookFiles,
  books,
  chapters,
  concepts,
  topics,
  topicMastery,
} from "@/server/db/schema";
import { DomainError } from "@/server/domain/errors";
import {
  cancelBookAnalysis,
  enqueueBookAnalysis,
  ensureAnalysisWorker,
} from "@/server/services/analysis-worker";

const maxUploadBytes = Number(process.env.MAX_UPLOAD_BYTES ?? 20 * 1024 * 1024);

function getDataDirectory() {
  return path.resolve(process.env.BOOKMENTOR_DATA_DIR ?? path.join(process.cwd(), "data"));
}

export async function ingestBook(file: File) {
  if (file.size === 0) throw new DomainError("EMPTY_FILE", "Boş dosya yüklenemez.");
  if (file.size > maxUploadBytes) throw new DomainError("FILE_TOO_LARGE", "PDF yükleme sınırını aşıyor.", 413);
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new DomainError("UNSUPPORTED_TYPE", "Yalnızca PDF dosyaları destekleniyor.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.length < 5 || new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
    throw new DomainError("INVALID_PDF", "Dosya geçerli bir PDF imzası taşımıyor.");
  }
  const id = randomUUID();
  const fileId = randomUUID();
  const now = new Date().toISOString();
  const safeName = file.name.replace(/[^\p{L}\p{N}._-]/gu, "_").slice(-120);
  const uploadDirectory = path.join(getDataDirectory(), "uploads", id);
  const storagePath = path.join(uploadDirectory, safeName);

  await fs.mkdir(uploadDirectory, { recursive: true });
  await fs.writeFile(storagePath, bytes);
  try {
    db.transaction((tx) => {
      tx.insert(books).values({
        id,
        title: file.name.replace(/\.pdf$/i, "") || "Başlıksız kitap",
        status: "pending",
        analysisVersion: 1,
        pageCount: 0,
        analysisProgress: 0,
        analysisStage: "queued",
        createdAt: now,
        updatedAt: now,
      }).run();
      tx.insert(bookFiles).values({
        id: fileId,
        bookId: id,
        originalName: file.name,
        storagePath,
        sha256: createHash("sha256").update(bytes).digest("hex"),
        byteSize: file.size,
        mimeType: "application/pdf",
        createdAt: now,
      }).run();
    });
  } catch (error) {
    await fs.rm(uploadDirectory, { recursive: true, force: true });
    throw error;
  }

  await enqueueBookAnalysis(id);
  return { id, status: "pending" as const };
}

export async function listBooks() {
  await ensureAnalysisWorker();
  const rows = await db.select({
    id: books.id,
    title: books.title,
    status: books.status,
    analysisProgress: books.analysisProgress,
    analysisStage: books.analysisStage,
    errorCode: books.errorCode,
    pageCount: books.pageCount,
    analysisVersion: books.analysisVersion,
    createdAt: books.createdAt,
    updatedAt: books.updatedAt,
    byteSize: bookFiles.byteSize,
  }).from(books)
    .leftJoin(bookFiles, eq(bookFiles.bookId, books.id))
    .orderBy(desc(books.updatedAt));

  const topicRows = await db.select({
    bookId: topics.bookId,
    topicId: topics.id,
    mastery: topicMastery.knowledgeMastery,
    contentProgress: topicMastery.contentProgress,
  }).from(topics).leftJoin(topicMastery, eq(topicMastery.topicId, topics.id));
  return rows.map((book) => {
    const bookTopics = topicRows.filter((topic) => topic.bookId === book.id);
    const divisor = bookTopics.length || 1;
    return {
      ...book,
      topicCount: bookTopics.length,
      mastery: Math.round(bookTopics.reduce((sum, topic) => sum + (topic.mastery ?? 0), 0) / divisor),
      contentProgress: Math.round(
        bookTopics.reduce((sum, topic) => sum + (topic.contentProgress ?? 0), 0) / divisor,
      ),
    };
  });
}

export async function getBookAnalysisState(bookId: string) {
  await ensureAnalysisWorker();
  const book = await db.query.books.findFirst({ where: eq(books.id, bookId) });
  if (!book) throw new DomainError("BOOK_NOT_FOUND", "Kitap bulunamadı.", 404);
  return {
    id: book.id,
    title: book.title,
    status: book.status,
    progress: book.analysisProgress,
    stage: book.analysisStage,
    errorCode: book.errorCode,
    pageCount: book.pageCount,
    updatedAt: book.updatedAt,
  };
}

export async function retryBookAnalysis(bookId: string) {
  const book = await db.query.books.findFirst({ where: eq(books.id, bookId) });
  if (!book) throw new DomainError("BOOK_NOT_FOUND", "Kitap bulunamadı.", 404);
  if (book.status !== "failed") {
    throw new DomainError("ANALYSIS_NOT_RETRYABLE", "Yalnızca başarısız analiz yeniden denenebilir.", 409);
  }
  await db.update(books).set({
    status: "pending",
    analysisStage: "queued",
    analysisProgress: 0,
    errorCode: null,
    processingStartedAt: null,
    completedAt: null,
    updatedAt: new Date().toISOString(),
  }).where(eq(books.id, bookId));
  await enqueueBookAnalysis(bookId);
  return { id: bookId, status: "pending" as const };
}

export async function deleteBook(bookId: string) {
  const book = await db.query.books.findFirst({ where: eq(books.id, bookId) });
  if (!book) throw new DomainError("BOOK_NOT_FOUND", "Kitap bulunamadı.", 404);
  cancelBookAnalysis(bookId);
  const files = await db.select().from(bookFiles).where(eq(bookFiles.bookId, bookId));
  const expectedDirectory = path.resolve(getDataDirectory(), "uploads", bookId);
  for (const file of files) {
    const actualDirectory = path.resolve(path.dirname(file.storagePath));
    if (actualDirectory !== expectedDirectory) {
      throw new DomainError("UNSAFE_STORAGE_PATH", "Kitap dosyasının güvenli depolama yolu doğrulanamadı.", 500);
    }
  }
  await fs.rm(expectedDirectory, { recursive: true, force: true });
  await db.delete(books).where(eq(books.id, bookId));
}

export async function getBookDashboard(bookId: string) {
  await ensureAnalysisWorker();
  const book = await db.query.books.findFirst({ where: eq(books.id, bookId) });
  if (!book) throw new DomainError("BOOK_NOT_FOUND", "Kitap bulunamadı.", 404);
  const chapterRows = await db.select().from(chapters)
    .where(and(eq(chapters.bookId, bookId), eq(chapters.analysisVersion, book.analysisVersion)))
    .orderBy(asc(chapters.orderIndex));
  const topicRows = await db.select({
    id: topics.id,
    title: topics.title,
    orderIndex: topics.orderIndex,
    estimatedMinutes: topics.estimatedMinutes,
    difficulty: topics.difficulty,
    chapterId: topics.chapterId,
    mastery: topicMastery.knowledgeMastery,
    contentProgress: topicMastery.contentProgress,
  }).from(topics)
    .leftJoin(topicMastery, eq(topicMastery.topicId, topics.id))
    .where(and(eq(topics.bookId, bookId), eq(topics.analysisVersion, book.analysisVersion)))
    .orderBy(asc(topics.orderIndex));
  const allConceptRows = await db.select({
    id: concepts.id,
    topicId: concepts.topicId,
    label: concepts.label,
  }).from(concepts).innerJoin(topics, eq(concepts.topicId, topics.id)).where(eq(topics.bookId, bookId));

  return {
    book,
    chapters: chapterRows,
    topics: topicRows,
    conceptCount: allConceptRows.length,
    estimatedMinutes: topicRows.reduce((sum, topic) => sum + topic.estimatedMinutes, 0),
  };
}
