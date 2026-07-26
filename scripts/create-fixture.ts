import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "node:fs/promises";
import path from "node:path";

const sections = [
  {
    title: "BOLUM 1: Cache Temelleri",
    body: "Cache storage speed kavramlarini bir araya getirir. Cache sik kullanilan veriyi hizli storage alaninda tutar. Bu sayede speed artar ve tekrar eden erisimlerin latency maliyeti azalir. Cache dogruluk icin gecersiz kilma kurallariyla birlikte kullanilmalidir. Ornek olarak bir urun katalogu sik okunan kayitlari cache icinde saklayabilir.",
  },
  {
    title: "BOLUM 2: Gecersiz Kilma",
    body: "Invalidation consistency update kavramlari cache tasariminin kritik parcasidir. Kaynak veri update oldugunda eski cache kaydi gecersiz kilinmalidir. Aksi halde consistency bozulur. Time to live ve olay tabanli invalidation farkli kosullarda uygulanabilir. Kritik karar veri tazeligi ihtiyacina dayanir.",
  },
  {
    title: "BOLUM 3: Olcme ve Izleme",
    body: "Metrics hit rate latency kavramlari sistem davranisini gorunur yapar. Hit rate yuksek olsa bile latency ve hata orani birlikte izlenmelidir. Metrics dogru kapasite kararlarini destekler. Bir performans deneyi cache acik ve kapali sonuclari ayni yuk altinda karsilastirir.",
  },
];

async function main() {
  const document = await PDFDocument.create();
  const font = await document.embedFont(StandardFonts.Helvetica);
  for (const section of sections) {
    const page = document.addPage([595, 842]);
    page.drawText(section.title, { x: 54, y: 770, size: 20, font, color: rgb(0.12, 0.25, 0.21) });
    const words = section.body.split(" ");
    const lines: string[] = [];
    let line = "";
    for (const word of words) {
      if (`${line} ${word}`.length > 76) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    }
    lines.push(line);
    lines.forEach((value, index) => page.drawText(value, { x: 54, y: 720 - index * 24, size: 12, font }));
    page.drawText("BookMentor test fixture", { x: 54, y: 48, size: 9, font, color: rgb(.45, .45, .45) });
  }

  const outputDirectory = path.resolve(process.cwd(), "fixtures");
  await fs.mkdir(outputDirectory, { recursive: true });
  const output = path.join(outputDirectory, "bookmentor-ornek.pdf");
  await fs.writeFile(output, await document.save());
  console.log(`Fixture oluşturuldu: ${output}`);

  const noTextDocument = await PDFDocument.create();
  noTextDocument.addPage([595, 842]);
  const noTextOutput = path.join(outputDirectory, "bookmentor-metinsiz.pdf");
  await fs.writeFile(noTextOutput, await noTextDocument.save());
  console.log(`Metinsiz fixture oluşturuldu: ${noTextOutput}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
