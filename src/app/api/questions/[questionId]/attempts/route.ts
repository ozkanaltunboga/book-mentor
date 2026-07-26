import { NextResponse } from "next/server";
import { z } from "zod";
import { apiError } from "@/server/http";
import { evaluateAttempt } from "@/server/services/assessment";

const bodySchema = z.object({ answer: z.string().trim().min(1).max(10_000) });

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ questionId: string }> }) {
  try {
    const { questionId } = await context.params;
    const body = bodySchema.parse(await request.json());
    return NextResponse.json(await evaluateAttempt(questionId, body.answer));
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: { code: "INVALID_ANSWER", message: "Yanıt boş olamaz ve 10.000 karakteri aşamaz." } },
        { status: 400 },
      );
    }
    return apiError(error);
  }
}
