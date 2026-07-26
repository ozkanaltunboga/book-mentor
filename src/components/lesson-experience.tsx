"use client";

import { useState } from "react";
import { ArrowLeft, BookOpenCheck, CheckCircle2, LoaderCircle, Quote, Target } from "lucide-react";
import Link from "next/link";

interface Props {
  data: {
    topic: { id: string; bookId: string; title: string };
    lesson: { objective: string; explanation: string; example: string };
    question: { id: string; prompt: string };
    sources: { id: string; pageStart: number; pageEnd: number; chapterTitle: string; quote: string }[];
  };
}

type Result = {
  evaluation: {
    classification: string;
    score: number;
    correctPoints: string[];
    missingPoints: string[];
    feedback: string;
    nextAction: string;
  };
  mastery: { knowledgeMastery: number; recallConfidence: number };
  review: { dueAt: string; intervalDays: number };
};

const labels: Record<string, string> = {
  fully_correct: "Tam doğru",
  alternative_correct: "Alternatif ama doğru",
  partially_correct: "Kısmen doğru",
  critical_error: "Kritik hata içeriyor",
  incorrect: "Henüz doğru değil",
  uncertain: "Daha fazla ayrıntı gerekli",
};

export function LessonExperience({ data }: Props) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function evaluate() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/questions/${data.question.id}/attempts`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answer }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message ?? "Değerlendirme başarısız.");
      setResult(body);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Değerlendirme başarısız.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-shell lesson-layout">
      <aside className="lesson-aside">
        <Link href={`/books/${data.topic.bookId}`}><ArrowLeft size={16} /> Analize dön</Link>
        <div className="lesson-progress"><span>AKTİF MİKRO KONU</span><strong>{data.topic.title}</strong></div>
        <div className="source-list">
          <span>KULLANILAN KAYNAKLAR</span>
          {data.sources.map((source) => (
            <details key={source.id}>
              <summary><BookOpenCheck size={16} /> {source.chapterTitle} · s. {source.pageStart}</summary>
              <p>{source.quote}</p>
            </details>
          ))}
        </div>
      </aside>
      <div className="lesson-content">
        <section className="lesson-hero">
          <div className="eyebrow">MİKRO DERS • 01</div>
          <h1>{data.topic.title}</h1>
          <div className="objective"><Target size={20} /><div><span>ÖĞRENME HEDEFİ</span><p>{data.lesson.objective}</p></div></div>
        </section>
        <article className="reading-card">
          <h2>Kısa anlatım</h2>
          <p>{data.lesson.explanation}</p>
          <blockquote><Quote size={20} /><p>{data.lesson.example}</p></blockquote>
        </article>
        <section className="question-card">
          <div className="question-number">AÇIK UÇLU SORU</div>
          <h2>{data.question.prompt}</h2>
          <label htmlFor="answer">Yanıtın</label>
          <textarea
            id="answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Kendi sözlerinle açıkla; tek bir kalıp cevap aramıyoruz."
            rows={6}
            disabled={loading}
          />
          <button className="primary-button" onClick={evaluate} disabled={!answer.trim() || loading}>
            {loading && <LoaderCircle className="spin" size={18} />}
            Yanıtı rubrikle değerlendir
          </button>
          {error && <p className="form-message error" role="alert">{error}</p>}
        </section>
        {result && (
          <section className={`result-card ${result.evaluation.classification}`}>
            <div className="result-top">
              <CheckCircle2 size={28} />
              <div><span>DEĞERLENDİRME</span><h2>{labels[result.evaluation.classification]}</h2></div>
              <strong>{result.evaluation.score}<small>/100</small></strong>
            </div>
            <p>{result.evaluation.feedback}</p>
            <div className="result-details">
              <div><span>Doğru noktalar</span><strong>{result.evaluation.correctPoints.join(", ") || "—"}</strong></div>
              <div><span>Geliştirilecek</span><strong>{result.evaluation.missingPoints.join(", ") || "Yok"}</strong></div>
              <div><span>Yeni hâkimiyet</span><strong>%{Math.round(result.mastery.knowledgeMastery)}</strong></div>
            </div>
            <Link className="primary-button link-button" href={`/progress/${data.topic.bookId}`}>
              Güncellenen ilerlemeyi gör
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
