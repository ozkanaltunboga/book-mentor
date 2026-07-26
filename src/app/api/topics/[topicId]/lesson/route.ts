import { NextResponse } from "next/server";
import { apiError } from "@/server/http";
import { getOrCreateLesson } from "@/server/services/learning";

export const runtime = "nodejs";

export async function POST(_: Request, context: { params: Promise<{ topicId: string }> }) {
  try {
    const { topicId } = await context.params;
    return NextResponse.json(await getOrCreateLesson(topicId));
  } catch (error) {
    return apiError(error);
  }
}
