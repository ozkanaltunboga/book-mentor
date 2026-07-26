import { NextResponse } from "next/server";
import { DomainError } from "@/server/domain/errors";

export function apiError(error: unknown) {
  if (error instanceof DomainError) {
    return NextResponse.json({ error: { code: error.code, message: error.message } }, { status: error.status });
  }
  console.error("BookMentor request failed", error instanceof Error ? error.message : "unknown");
  return NextResponse.json(
    { error: { code: "INTERNAL_ERROR", message: "Beklenmeyen bir hata oluştu." } },
    { status: 500 },
  );
}
