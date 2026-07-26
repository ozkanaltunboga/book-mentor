import { NextResponse } from "next/server";
import { apiError } from "@/server/http";
import { retryBookAnalysis } from "@/server/services/books";

export const runtime = "nodejs";

export async function POST(_: Request, context: { params: Promise<{ bookId: string }> }) {
  try {
    const { bookId } = await context.params;
    return NextResponse.json(await retryBookAnalysis(bookId), { status: 202 });
  } catch (error) {
    return apiError(error);
  }
}
