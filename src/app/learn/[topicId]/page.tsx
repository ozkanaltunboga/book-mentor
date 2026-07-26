import { notFound } from "next/navigation";
import { LessonExperience } from "@/components/lesson-experience";
import { DomainError } from "@/server/domain/errors";
import { getOrCreateLesson } from "@/server/services/learning";

export const dynamic = "force-dynamic";

export default async function LearnPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  let data;
  try {
    data = await getOrCreateLesson(topicId);
  } catch (error) {
    if (error instanceof DomainError && error.status === 404) notFound();
    throw error;
  }
  if (!data.lesson || !data.question) notFound();
  return <LessonExperience data={{ topic: data.topic, lesson: data.lesson, question: data.question, sources: data.sources }} />;
}
