import { ArrowLeft, Brain, CalendarClock, CircleGauge, TrendingUp } from "lucide-react";
import Link from "next/link";
import { getBookDashboard } from "@/server/services/books";
import { ProgressVisuals } from "@/components/progress-visuals";

export const dynamic = "force-dynamic";

export default async function ProgressPage({ params }: { params: Promise<{ bookId: string }> }) {
  const { bookId } = await params;
  const data = await getBookDashboard(bookId);
  const avgMastery = data.topics.length
    ? data.topics.reduce((sum, topic) => sum + (topic.mastery ?? 0), 0) / data.topics.length
    : 0;
  const avgContent = data.topics.length
    ? data.topics.reduce((sum, topic) => sum + (topic.contentProgress ?? 0), 0) / data.topics.length
    : 0;

  return (
    <div className="page-shell progress-page">
      <Link className="back-link" href={`/books/${bookId}`}><ArrowLeft size={16} /> Kitap analizine dön</Link>
      <section className="dashboard-title">
        <div><div className="eyebrow">İLERLEME HARİTASI</div><h1>Öğrenmenin gerçek görünümü</h1><p>{data.book.title}</p></div>
      </section>
      <section className="metric-grid">
        <Metric icon={<CircleGauge />} label="İçerik ilerlemesi" value={`%${Math.round(avgContent)}`} />
        <Metric icon={<Brain />} label="Gerçek hâkimiyet" value={`%${Math.round(avgMastery)}`} />
        <Metric icon={<TrendingUp />} label="Çalışılan konu" value={data.topics.filter((topic) => topic.contentProgress).length} />
        <Metric icon={<CalendarClock />} label="Toplam rota" value={`${data.estimatedMinutes} dk`} />
      </section>
      <ProgressVisuals topics={data.topics} />
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return <article className="metric"><div>{icon}</div><strong>{value}</strong><span>{label}</span></article>;
}
