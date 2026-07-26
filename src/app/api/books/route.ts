import { NextResponse } from "next/server";
import { apiError } from "@/server/http";
import { ingestBook, listBooks } from "@/server/services/books";

export const runtime = "nodejs";

export async function GET() {
  try {
    return NextResponse.json({ books: await listBooks() });
  } catch (error) {
    return apiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: { code: "FILE_REQUIRED", message: "PDF dosyası gerekli." } }, { status: 400 });
    }
    const result = await ingestBook(file);
    return NextResponse.json(result, { status: 202 });
  } catch (error) {
    return apiError(error);
  }
}
