"use client";

import { BookOpen, Clock3, RefreshCw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LibraryBook {
  id: string;
  title: string;
  status: "pending" | "processing" | "completed" | "failed";
  analysisProgress: number;
  analysisStage: string;
  errorCode: string | null;
  pageCount: number;
  topicCount: number;
  mastery: number;
  contentProgress: number;
  byteSize: number | null;
}

const stageLabels: Record<string, string> = {
  queued: "Sırada",
  validating: "PDF doğrulanıyor",
  extracting: "Metin ve sayfalar çıkarılıyor",
  structuring: "Bölüm ve konular kuruluyor",
  indexing: "Kaynaklar indeksleniyor",
  finalizing: "Analiz tamamlanıyor",
  completed: "Hazır",
  failed: "Analiz başarısız",
};

export function BookLibrary({ initialBooks }: { initialBooks: LibraryBook[] }) {
  const router = useRouter();
  const [books, setBooks] = useState(initialBooks);
  const hasActive = books.some((book) => book.status === "pending" || book.status === "processing");

  useEffect(() => {
    if (!hasActive) return;
    const timer = window.setInterval(async () => {
      const response = await fetch("/api/books", { cache: "no-store" });
      if (!response.ok) return;
      const body = await response.json();
      setBooks(body.books);
    }, 1200);
    return () => window.clearInterval(timer);
  }, [hasActive]);

  async function retry(bookId: string) {
    const response = await fetch(`/api/books/${bookId}/retry`, { method: "POST" });
    if (response.ok) {
      setBooks((current) => current.map((book) => book.id === bookId
        ? { ...book, status: "pending", analysisStage: "queued", analysisProgress: 0, errorCode: null }
        : book));
      router.refresh();
    }
  }

  async function remove(book: LibraryBook) {
    if (!window.confirm(`“${book.title}” kitabı, PDF dosyası ve tüm ilerleme verileri silinsin mi?`)) return;
    const response = await fetch(`/api/books/${book.id}`, { method: "DELETE" });
    if (response.ok) {
      setBooks((current) => current.filter((item) => item.id !== book.id));
      router.refresh();
    }
  }

  if (!books.length) return null;
  return (
    <section className="library-section" aria-labelledby="library-title">
      <div className="library-heading">
        <div><span>KİTAPLIĞIN</span><h2 id="library-title">Kaldığın yerden devam et</h2></div>
        <strong>{books.length} kitap</strong>
      </div>
      <div className="book-grid">
        {books.map((book) => (
          <article className={`book-card ${book.status}`} key={book.id}>
            <div className="book-card-top">
              <div className="book-icon"><BookOpen /></div>
              <button className="icon-button" onClick={() => remove(book)} aria-label={`${book.title} kitabını sil`}>
                <Trash2 size={17} />
              </button>
            </div>
            <div>
              <span className="book-status">{stageLabels[book.analysisStage] ?? book.analysisStage}</span>
              <h3>{book.title}</h3>
              {book.status === "completed" ? (
                <p>{book.pageCount} sayfa · {book.topicCount} konu</p>
              ) : (
                <p>{book.status === "failed" ? `Hata: ${book.errorCode ?? "ANALYSIS_FAILED"}` : `%${book.analysisProgress} tamamlandı`}</p>
              )}
            </div>
            {book.status === "completed" ? (
              <>
                <div className="book-metrics">
                  <div><span>İçerik</span><strong>%{book.contentProgress}</strong></div>
                  <div><span>Hâkimiyet</span><strong>%{book.mastery}</strong></div>
                </div>
                <Link className="secondary-button" href={`/books/${book.id}`}>Devam et</Link>
              </>
            ) : book.status === "failed" ? (
              <button className="secondary-button" onClick={() => retry(book.id)}>
                <RefreshCw size={16} /> Yeniden dene
              </button>
            ) : (
              <>
                <div className="progress-track" aria-label={`Analiz yüzde ${book.analysisProgress}`}>
                  <i style={{ width: `${book.analysisProgress}%` }} />
                </div>
                <Link className="secondary-button" href={`/books/${book.id}`}>
                  <Clock3 size={16} /> Analizi izle
                </Link>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
