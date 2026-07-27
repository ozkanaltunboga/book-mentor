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
  it("içindekiler girdilerini bölüm saymaz ve gerçek bölüm başlıklarını temizler", () => {
    const result = analyzePages([
      [
        "Contents",
        "Chapter 12. Starting a System 656",
        "Chapter 13. Maintaining the System 659",
        "Chapter 14. Mastering the Kernel 663",
        "Chapter 15. Managing the Filesystem 665",
        "Chapter 16. Administering Advanced Storage Devices 667",
        "Chapter 17. Navigating Network Services 671",
      ].join("\n"),
      "Preface\nThis guide explains the LPIC-2 certification path.",
      "Chapter 12. Starting a System\nBoot targets and system services are introduced.",
      "Starting a System 657\nThe chapter continues with service management.",
      "Chapter 13. Maintaining the System\nMaintenance tasks and recovery are explained.",
    ]);

    expect(result.map((chapter) => chapter.title)).toEqual([
      "Chapter 12. Starting a System",
      "Chapter 13. Maintaining the System",
    ]);
    expect(result[0]).toMatchObject({ startPage: 3, endPage: 4 });
    expect(result[0].topic.title).toBe("Starting a System");
  });

  it("tekrarlanan bölüm üstbilgilerini tek bölümde birleştirir", () => {
    const result = analyzePages([
      "Chapter 12. Starting a System\nBoot process overview.",
      "Chapter 12. Starting a System 657\nService managers and targets.",
      "Chapter 12. Starting a System 658\nSystem recovery concepts.",
      "Chapter 13. Maintaining the System\nMaintenance tasks.",
    ]);

    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({
      title: "Chapter 12. Starting a System",
      startPage: 1,
      endPage: 3,
    });
  });

  it("giriş metnindeki bölüm açıklamasını gerçek bölüm başlangıcı saymaz", () => {
    const result = analyzePages([
      [
        "xxvi Introduction",
        "Chapter 5: Administering Advanced Storage Devices This chapter takes a look at two of",
        "the more advanced storage methods used in Linux environments.",
      ].join("\n"),
      "Introduction\nThe guide continues with an overview of the certification.",
      "Chapter 5: Administering Advanced Storage Devices\nRAID and logical volumes are introduced.",
      "Chapter 6: Navigating Network Services\nNetwork interfaces and routing are explained.",
    ]);

    expect(result.map((chapter) => chapter.title)).toEqual([
      "Chapter 5: Administering Advanced Storage Devices",
      "Chapter 6: Navigating Network Services",
    ]);
    expect(result[0]).toMatchObject({ startPage: 3, endPage: 3 });
  });
  it("sayfa numarasız bölüm kataloğunu gerçek bölüm başlangıcı saymaz", () => {
    const result = analyzePages([
      [
        "The LPI 201",
        "Exam",
        "Chapter 1: Starting a System",
        "Chapter 2: Maintaining the System",
        "Chapter 3: Mastering the Kernel",
        "Chapter 4: Managing the Filesystem",
        "Chapter 5: Administering Advanced Storage Devices",
        "Chapter 6: Navigating Network Services",
        "Part",
        "I",
      ].join("\n"),
      "Chapter 1: Starting a System\nExam objectives and the Linux boot process.",
      "Chapter 2: Maintaining the System\nMaintenance and recovery tasks.",
    ]);

    expect(result[0]).toMatchObject({
      title: "Chapter 1: Starting a System",
      startPage: 2,
      endPage: 2,
    });
    expect(result[0].topic.quote).not.toContain("The LPI 201");
  });
  it("çok uzun bölüm sürelerini kullanıcıya makul bir üst sınırla sunar", () => {
    const longPage = `Chapter 1: Large Systems\n${"architecture ".repeat(30_000)}`;
    const [result] = analyzePages([longPage]);

    expect(result.topic.estimatedMinutes).toBe(480);
  });
});
