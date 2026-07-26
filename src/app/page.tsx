import { ArrowUpRight, BookOpen, BrainCircuit, LineChart } from "lucide-react";
import { UploadBook } from "@/components/upload-book";
import { BookLibrary } from "@/components/book-library";
import { listBooks } from "@/server/services/books";

export const dynamic = "force-dynamic";

export default async function Home() {
  const books = await listBooks();
  return (
    <div className="page-shell home-page">
      <div className="home-grid">
        <section className="hero">
          <div className="eyebrow">KAYNAKLI • ÖLÇÜLEBİLİR • KİŞİSEL</div>
          <h1>Kitabını bir<br /><em>öğrenme sistemine</em><br />dönüştür.</h1>
          <p className="hero-copy">
            BookMentor kitabın yapısını çıkarır, mikro dersler üretir, verdiğin
            cevapları rubrikle değerlendirir ve gerçek hâkimiyetini izler.
          </p>
          <div className="principles">
            <span><BookOpen size={18} /> Her iddia kitapta bir kaynağa bağlı</span>
            <span><BrainCircuit size={18} /> Okuma ve öğrenme ayrı ölçülür</span>
            <span><LineChart size={18} /> İlerlemen cevaplarınla güncellenir</span>
          </div>
        </section>
        <section className="upload-panel" aria-labelledby="upload-title">
          <div className="panel-index">YENİ KİTAP <ArrowUpRight size={16} /></div>
          <h2 id="upload-title">Bir kitap ekle</h2>
          <p>Metin katmanı bulunan, en fazla 20 MB ve 1500 sayfa PDF.</p>
          <UploadBook />
          <p className="privacy-note">Dosyan yalnızca yerel uygulama alanında saklanır. OCR bu sürümde desteklenmiyor.</p>
        </section>
      </div>
      <BookLibrary initialBooks={books} />
    </div>
  );
}
