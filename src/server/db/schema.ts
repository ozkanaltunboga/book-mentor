import { integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const timestamps = {
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
};

export const books = sqliteTable("books", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  status: text("status", { enum: ["pending", "processing", "completed", "failed"] }).notNull(),
  analysisVersion: integer("analysis_version").notNull().default(1),
  pageCount: integer("page_count").notNull().default(0),
  analysisProgress: integer("analysis_progress").notNull().default(0),
  analysisStage: text("analysis_stage", {
    enum: ["queued", "validating", "extracting", "structuring", "indexing", "finalizing", "completed", "failed"],
  }).notNull().default("queued"),
  errorCode: text("error_code"),
  processingStartedAt: text("processing_started_at"),
  completedAt: text("completed_at"),
  ...timestamps,
});

export const bookFiles = sqliteTable("book_files", {
  id: text("id").primaryKey(),
  bookId: text("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  originalName: text("original_name").notNull(),
  storagePath: text("storage_path").notNull(),
  sha256: text("sha256").notNull(),
  byteSize: integer("byte_size").notNull(),
  mimeType: text("mime_type").notNull(),
  createdAt: text("created_at").notNull(),
});

export const bookPages = sqliteTable("book_pages", {
  id: text("id").primaryKey(),
  bookId: text("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  analysisVersion: integer("analysis_version").notNull(),
  pageNumber: integer("page_number").notNull(),
  text: text("text").notNull(),
  charCount: integer("char_count").notNull(),
});

export const chapters = sqliteTable("chapters", {
  id: text("id").primaryKey(),
  bookId: text("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  analysisVersion: integer("analysis_version").notNull(),
  title: text("title").notNull(),
  orderIndex: integer("order_index").notNull(),
  startPage: integer("start_page").notNull(),
  endPage: integer("end_page").notNull(),
  confidence: real("confidence").notNull(),
});

export const topics = sqliteTable("topics", {
  id: text("id").primaryKey(),
  bookId: text("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  chapterId: text("chapter_id").notNull().references(() => chapters.id, { onDelete: "cascade" }),
  analysisVersion: integer("analysis_version").notNull(),
  title: text("title").notNull(),
  orderIndex: integer("order_index").notNull(),
  estimatedMinutes: integer("estimated_minutes").notNull(),
  difficulty: integer("difficulty").notNull(),
});

export const concepts = sqliteTable("concepts", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  importance: real("importance").notNull(),
});

export const sourceReferences = sqliteTable("source_references", {
  id: text("id").primaryKey(),
  bookId: text("book_id").notNull().references(() => books.id, { onDelete: "cascade" }),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  pageStart: integer("page_start").notNull(),
  pageEnd: integer("page_end").notNull(),
  chapterTitle: text("chapter_title").notNull(),
  quote: text("quote").notNull(),
  relevance: real("relevance").notNull(),
});

export const lessons = sqliteTable("lessons", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  contractVersion: text("contract_version").notNull(),
  objective: text("objective").notNull(),
  explanation: text("explanation").notNull(),
  example: text("example").notNull(),
  sourceIdsJson: text("source_ids_json").notNull(),
  createdAt: text("created_at").notNull(),
});

export const questions = sqliteTable("questions", {
  id: text("id").primaryKey(),
  lessonId: text("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  prompt: text("prompt").notNull(),
  rubricJson: text("rubric_json").notNull(),
  sourceIdsJson: text("source_ids_json").notNull(),
  createdAt: text("created_at").notNull(),
});

export const attempts = sqliteTable("attempts", {
  id: text("id").primaryKey(),
  questionId: text("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  answer: text("answer").notNull(),
  assistanceLevel: integer("assistance_level").notNull().default(0),
  evaluationJson: text("evaluation_json").notNull(),
  createdAt: text("created_at").notNull(),
});

export const topicMastery = sqliteTable("topic_mastery", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  contentProgress: real("content_progress").notNull(),
  knowledgeMastery: real("knowledge_mastery").notNull(),
  recallConfidence: real("recall_confidence").notNull(),
  independentCorrectCount: integer("independent_correct_count").notNull(),
  criticalErrorCount: integer("critical_error_count").notNull(),
  lastStudiedAt: text("last_studied_at").notNull(),
  lastIndependentCorrectAt: text("last_independent_correct_at"),
  updatedAt: text("updated_at").notNull(),
}, (table) => [uniqueIndex("topic_mastery_topic_unique").on(table.topicId)]);

export const reviewSchedules = sqliteTable("review_schedules", {
  id: text("id").primaryKey(),
  topicId: text("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  dueAt: text("due_at").notNull(),
  intervalDays: integer("interval_days").notNull(),
  reason: text("reason").notNull(),
  updatedAt: text("updated_at").notNull(),
}, (table) => [uniqueIndex("review_schedule_topic_unique").on(table.topicId)]);
