import { describe, expect, it } from "vitest";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { extractPdfPages, resolveMaxPdfPages } from "@/server/domain/pdf";

describe("PDF çıkarımı", () => {
  it("metni fiziksel sayfa sırasıyla çıkarır", async () => {
    const document = await PDFDocument.create();
    const font = await document.embedFont(StandardFonts.Helvetica);
    for (const [index, marker] of ["FIRST_PAGE", "SECOND_PAGE"].entries()) {
      const page = document.addPage();
      for (let line = 0; line < 4; line++) {
        page.drawText(`${marker} text layer content remains searchable line ${line}`, {
          x: 40,
          y: 700 - line * 24,
          font,
        });
      }
      page.drawText(`Page ${index + 1}`, { x: 40, y: 650, font });
    }
    const pages = await extractPdfPages(await document.save());
    expect(pages).toHaveLength(2);
    expect(pages[0]).toContain("FIRST_PAGE");
    expect(pages[1]).toContain("SECOND_PAGE");
  });

  it("PDF olmayan veriyi açık kodla reddeder", async () => {
    await expect(extractPdfPages(new TextEncoder().encode("not a pdf"))).rejects.toMatchObject({
      code: "INVALID_PDF",
    });
  });

  it("sayfa sınırını varsayılan 1500 ve güvenli yapılandırma olarak çözer", () => {
    expect(resolveMaxPdfPages()).toBe(1500);
    expect(resolveMaxPdfPages("1750")).toBe(1750);
    expect(resolveMaxPdfPages("0")).toBe(1500);
    expect(resolveMaxPdfPages("not-a-number")).toBe(1500);
  });
});
