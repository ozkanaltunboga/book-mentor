import { describe, expect, it } from "vitest";
import { evaluationSchema } from "@/server/domain/contracts";

describe("yapılandırılmış model çıktısı", () => {
  it("geçersiz sınıfı ilerleme katmanına geçirmez", () => {
    expect(() => evaluationSchema.parse({
      version: "answer-evaluation.v1",
      classification: "looks_good",
      score: 100,
    })).toThrow();
  });
});
