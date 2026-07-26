import { ArrowRight, BookMarked, Clock3, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalysisCharts } from "@/components/analysis-charts";
import { AnalysisStatus } from "@/components/analysis-status";
import { DomainError } from "@/server/domain/errors";
import { getBookDashboard } from "@/server/services/books";

export const dynamic = "force-dynamic";

export default async function BookDashboard({ params }: { params: Promise<{ bookId: string }> }) {
  const { bookId } = await params;
  let data;
  try {
    data = await getBookDashboard(bookId);
  } catch (error) {
    if (error instanceof DomainError && error.status === 404) notFound();
    throw error;
  }
  if (data.book.status !== "completed") {
    return <AnalysisStatus initialState={{
      id: data.book.id,
      title: data.book.title,
      status: data.book.status,
      progress: data.book.analysisProgress,
      stage: data.book.analysisStage,
      errorCode: data.book.errorCode,
    }} />;
  }
  const firstTopic = data.topics[0];

  return (
    <div className="page-shell dashboard">
      <section className="dashboard-title">
        <div>
          <div className="eyebrow">ANALİZ TAMAMLANDI • SÜRÜM {data.book.analysisVersion}</div>
          <h1>{data.book.title}</h1>
          <p>Kitabın öğrenme yapısı çıkarıldı. İlk kaynaklı mikro derse hazırsın.</p>
        </div>
        {firstTopic && (
          <Link className="primary-button link-button" href={`/learn/${firstTopic.id}`}>
            İlk konuya başla <ArrowRight size={18} />
          </Link>
        )}
      </section>

      <section className="metric-grid" aria-label="Kitap analiz özeti">
        <Metric icon={<BookMarked />} label="Bölüm" value={data.chapters.length} />
        <Metric icon={<Layers3 />} label="Konu" value={data.topics.length} />
        <Metric icon={<Sparkles />} label="Kavram" value={data.conceptCount} />
        <Metric icon={<Clock3 />} label="Tahmini süre" value={`${data.estimatedMinutes} dk`} />
      </section>

      <AnalysisCharts topics={data.topics} />

      <section className="path-card">
        <div className="card-heading">
          <div><span>ÖNERİLEN ÖĞRENME YOLU</span><h2>Kaynağın sırasını koruyan başlangıç rotası</h2></div>
          <Link href={`/progress/${bookId}`}>İlerleme haritası <ArrowRight size={15} /></Link>
        </div>
        <ol className="learning-path">
          {data.topics.map((topic, index) => (
            <li key={topic.id} className={index === 0 ? "active" : ""}>
              <div className="path-index">{String(index + 1).padStart(2, "0")}</div>
              <div><strong>{topic.title}</strong><span>{topic.estimatedMinutes} dk • Zorluk {topic.difficulty}/5</span></div>
              <Link href={`/learn/${topic.id}`} aria-label={`${topic.title} dersine git`}><ArrowRight /></Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return <article className="metric"><div>{icon}</div><strong>{value}</strong><span>{label}</span></article>;
}
