"use client";

import { useState } from "react";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Lightbulb,
  LoaderCircle,
  Quote,
  RefreshCw,
  Target,
} from "lucide-react";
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
  attempt: { assistanceLevel: 0 | 1 };
  evaluation: {
    classification: string;
    score: number;
    correctPoints: string[];
    missingPoints: string[];
    feedback: string;
    nextAction: string;
  };
  reteaching: null | {
    version: "reteaching.v1";
    stage: 1;
    acknowledgedPoints: string[];
    hint: string;
    retryPrompt: string;
  };
  mastery: {
    knowledgeMastery: number;
    recallConfidence: number;
    independentCorrectCount: number;
  };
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

const correctClassifications = new Set(["fully_correct", "alternative_correct"]);

export function LessonExperience({ data }: Props) {
  const [answer, setAnswer] = useState("");
  const [assistanceLevel, setAssistanceLevel] = useState<0 | 1>(0);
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
      if (body.reteaching) setAssistanceLevel(1);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Değerlendirme başarısız.");
    } finally {
      setLoading(false);
    }
  }

  const assistedCorrect = Boolean(
    result
    && result.attempt.assistanceLevel > 0
    && correctClassifications.has(result.evaluation.classification),
  );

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
        {assistanceLevel === 0 && (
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
        )}
        {result && (
          <section className={`result-card ${result.evaluation.classification}`} aria-live="polite">
            <div className="result-top">
              <CheckCircle2 size={28} />
              <div><span>DEĞERLENDİRME</span><h2>{assistedCorrect ? "Destekli doğru" : labels[result.evaluation.classification]}</h2></div>
              <strong>{result.evaluation.score}<small>/100</small></strong>
            </div>
            <p>{result.evaluation.feedback}</p>
            <div className="result-details">
              <div><span>Doğru noktalar</span><strong>{result.evaluation.correctPoints.join(", ") || "—"}</strong></div>
              <div><span>Geliştirilecek</span><strong>{result.evaluation.missingPoints.join(", ") || "Yok"}</strong></div>
              <div><span>Yeni hâkimiyet</span><strong>%{Math.round(result.mastery.knowledgeMastery)}</strong></div>
            </div>

            {assistedCorrect && (
              <div className="assisted-note">
                <CheckCircle2 size={18} />
                <div><strong>Öğrenme kanıtı kaydedildi</strong><span>Bağımsız doğru sayılmadı</span></div>
              </div>
            )}

            {result.reteaching && (
              <section className="learning-support" aria-labelledby="learning-support-title">
                <div className="support-heading">
                  <div><span>ÖĞRENME DESTEĞİ · 1/4</span><h2 id="learning-support-title">Birlikte tamamlayalım</h2></div>
                  <Lightbulb size={24} />
                </div>
                <ol className="support-steps" aria-label="Yeniden öğretim aşamaları">
                  <li className="active"><span>01</span><strong>Küçük ipucu</strong></li>
                  <li><span>02</span><strong>Farklı örnek</strong></li>
                  <li><span>03</span><strong>Başka anlatım</strong></li>
                  <li><span>04</span><strong>Yakın tekrar</strong></li>
                </ol>
                <div className="support-grid">
                  <div><span>Doğru bulduğumuz kısım</span><strong>{result.reteaching.acknowledgedPoints.join(", ") || "Henüz net bir doğru nokta yok"}</strong></div>
                  <div className="hint-box"><span>Küçük ipucu</span><strong>{result.reteaching.hint}</strong></div>
                </div>
                <p>{result.reteaching.retryPrompt}</p>
                <label htmlFor="retry-answer">Yanıtını tamamla</label>
                <textarea
                  id="retry-answer"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  rows={5}
                  disabled={loading}
                />
                <button className="primary-button" onClick={evaluate} disabled={!answer.trim() || loading}>
                  {loading ? <LoaderCircle className="spin" size={18} /> : <RefreshCw size={18} />}
                  İpucuyla yeniden dene
                </button>
                {error && <p className="form-message error" role="alert">{error}</p>}
              </section>
            )}

            {!result.reteaching && (
              <Link className="primary-button link-button" href={`/progress/${data.topic.bookId}`}>
                Güncellenen ilerlemeyi gör
              </Link>
            )}
          </section>
        )}
      </div>
    </div>
  );
}