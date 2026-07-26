import { NextResponse } from "next/server";
import { apiError } from "@/server/http";
import { deleteBook, getBookAnalysisState } from "@/server/services/books";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ bookId: string }> }) {
  try {
    const { bookId } = await context.params;
    return NextResponse.json(await getBookAnalysisState(bookId));
  } catch (error) {
    return apiError(error);
  }
}

export async function DELETE(_: Request, context: { params: Promise<{ bookId: string }> }) {
  try {
    const { bookId } = await context.params;
    await deleteBook(bookId);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return apiError(error);
  }
}
