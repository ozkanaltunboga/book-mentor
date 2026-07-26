import { DomainError } from "./errors";

const DEFAULT_MAX_PAGES = 1500;
const MIN_TEXT_CHARS = 120;

export function resolveMaxPdfPages(value = process.env.MAX_PDF_PAGES): number {
  if (!value) return DEFAULT_MAX_PAGES;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 5000
    ? parsed
    : DEFAULT_MAX_PAGES;
}

function ensureSumPreciseCompatibility() {
  const math = Math as Math & { sumPrecise?: (values: Iterable<number>) => number };
  if (typeof math.sumPrecise === "function") return;
  Object.defineProperty(math, "sumPrecise", {
    configurable: true,
    value(values: Iterable<number>) {
      // Neumaier toplamı, düz toplamaya göre kayan nokta kaybını azaltır.
      let sum = 0;
      let correction = 0;
      for (const value of values) {
        const next = sum + value;
        correction += Math.abs(sum) >= Math.abs(value)
          ? (sum - next) + value
          : (value - next) + sum;
        sum = next;
      }
      return sum + correction;
    },
  });
}

export async function extractPdfPages(buffer: Uint8Array): Promise<string[]> {
  if (buffer.length < 5 || new TextDecoder().decode(buffer.slice(0, 5)) !== "%PDF-") {
    throw new DomainError("INVALID_PDF", "Dosya geçerli bir PDF imzası taşımıyor.");
  }

  try {
    ensureSumPreciseCompatibility();
    // Dinamik import, uyumluluk katmanının PDF.js modülü yüklenmeden kurulmasını sağlar.
    const { extractText, getDocumentProxy } = await import("unpdf");
    const pdf = await getDocumentProxy(buffer, { maxImageSize: 16_777_216 });
    const maxPages = resolveMaxPdfPages();
    if (pdf.numPages > maxPages) {
      throw new DomainError("PDF_TOO_LARGE", `PDF ${maxPages} sayfa sınırını aşıyor.`);
    }
    const result = await Promise.race([
      extractText(pdf, { mergePages: false }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new DomainError("PDF_TIMEOUT", "PDF çıkarımı zaman aşımına uğradı.")), 30_000),
      ),
    ]);
    const pages = result.text.map((value) => value.trim());
    const totalCharacters = pages.reduce((sum, page) => sum + page.length, 0);
    if (totalCharacters < MIN_TEXT_CHARS) {
      throw new DomainError(
        "NO_TEXT_LAYER",
        "PDF'de yeterli metin katmanı bulunamadı. OCR desteği henüz mevcut değil.",
      );
    }
    return pages;
  } catch (error) {
    if (error instanceof DomainError) throw error;
    const message = error instanceof Error ? error.message.toLowerCase() : "";
    if (message.includes("password")) {
      throw new DomainError("ENCRYPTED_PDF", "Şifreli PDF'ler desteklenmiyor.");
    }
    throw new DomainError("CORRUPT_PDF", "PDF okunamadı veya bozuk.", 422);
  }
}
