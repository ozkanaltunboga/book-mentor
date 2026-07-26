import { describe, expect, it } from "vitest";
import { analyzePages } from "@/server/domain/analysis";

describe("kitap yapı analizi", () => {
  it("başlığı, sayfa metadata'sını ve tekrar eden kavramları eşler", () => {
    const result = analyzePages([
      "BÖLÜM 1: Önbellek\nÖnbellek veriyi hızlandırır. Önbellek gecikmeyi azaltır. Kaynak veri korunur.",
    ]);
    expect(result[0]).toMatchObject({
      title: "BÖLÜM 1: Önbellek",
      startPage: 1,
      endPage: 1,
      confidence: 0.92,
    });
    expect(result[0].topic.concepts).toContain("önbellek");
  });

  it("başlıksız sayfa için kararlı bir geri dönüş üretir", () => {
    const [result] = analyzePages(["Bu cümle nokta ile biter. Başka bir açıklama daha vardır."]);
    expect(result.title).toBe("Bölüm 1");
    expect(result.confidence).toBe(0.68);
  });

  it("bölüm başlangıçları arasındaki fiziksel sayfaları aynı bölümde toplar", () => {
    const result = analyzePages([
      "BÖLÜM 1: Başlangıç\nİlk bölümün giriş metni ve temel kavramları.",
      "Devam eden açıklama.\nİlk bölüm burada sürmektedir.",
      "BÖLÜM 2: İleri Konular\nİkinci bölüm yeni bir yapıyı açıklar.",
    ]);
    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({ startPage: 1, endPage: 2 });
    expect(result[1]).toMatchObject({ startPage: 3, endPage: 3 });
  });
});
