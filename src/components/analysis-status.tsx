"use client";

import { AlertTriangle, ArrowLeft, CheckCircle2, LoaderCircle, RefreshCw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface State {
  id: string;
  title: string;
  status: "pending" | "processing" | "completed" | "failed";
  progress: number;
  stage: string;
  errorCode: string | null;
}

const stages = [
  ["validating", "PDF doğrulama"],
  ["extracting", "Metin ve sayfa çıkarımı"],
  ["structuring", "Bölüm ve konu yapısı"],
  ["indexing", "Kaynak indeksleme"],
  ["finalizing", "Son kontroller"],
];
const stageOrder = ["queued", ...stages.map(([key]) => key), "completed"];
const errors: Record<string, string> = {
  PDF_TOO_LARGE: "PDF, desteklenen 1500 sayfa sınırını aşıyor.",
  NO_TEXT_LAYER: "PDF'de yeterli metin katmanı bulunamadı. OCR henüz desteklenmiyor.",
  ENCRYPTED_PDF: "Şifreli PDF'ler desteklenmiyor.",
  CORRUPT_PDF: "PDF bozuk veya okunamıyor.",
  PDF_TIMEOUT: "PDF çıkarımı zaman aşımına uğradı.",
  BOOK_FILE_NOT_FOUND: "Kaynak PDF dosyası bulunamadı.",
};

export function AnalysisStatus({ initialState }: { initialState: State }) {
  const router = useRouter();
  const [state, setState] = useState(initialState);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (state.status === "completed") {
      router.refresh();
      return;
    }
    if (state.status === "failed") return;
    const timer = window.setInterval(async () => {
      const response = await fetch(`/api/books/${state.id}`, { cache: "no-store" });
      if (!response.ok) return;
      const next = await response.json();
      setState(next);
      if (next.status === "completed") router.refresh();
    }, 900);
    return () => window.clearInterval(timer);
  }, [router, state.id, state.status]);

  async function retry() {
    setBusy(true);
    const response = await fetch(`/api/books/${state.id}/retry`, { method: "POST" });
    if (response.ok) setState((current) => ({ ...current, status: "pending", stage: "queued", progress: 0, errorCode: null }));
    setBusy(false);
  }

  async function remove() {
    if (!window.confirm("Bu kitap, PDF dosyası ve tüm analiz verileri tamamen silinsin mi?")) return;
    setBusy(true);
    const response = await fetch(`/api/books/${state.id}`, { method: "DELETE" });
    if (response.ok) router.push("/");
    else setBusy(false);
  }

  const currentIndex = stageOrder.indexOf(state.stage);
  return (
    <div className="page-shell analysis-process">
      <Link className="back-link" href="/"><ArrowLeft size={16} /> Kitaplığa dön</Link>
      <section className="process-card">
        <div className={`process-symbol ${state.status}`}>
          {state.status === "failed" ? <AlertTriangle /> : state.status === "completed" ? <CheckCircle2 /> : <LoaderCircle className="spin" />}
        </div>
        <div className="eyebrow">{state.status === "failed" ? "ANALİZ DURDU" : "KİTAP ANALİZİ"}</div>
        <h1>{state.title}</h1>
        {state.status === "failed" ? (
          <p className="process-error">{errors[state.errorCode ?? ""] ?? "Analiz beklenmeyen bir nedenle tamamlanamadı."}</p>
        ) : (
          <p>Uygulamayı kapatabilirsin; analiz durumu kaydedilir ve sonraki açılışta sürdürülür.</p>
        )}
        <div className="large-progress">
          <div><span>Genel ilerleme</span><strong>%{state.progress}</strong></div>
          <div className="progress-track"><i style={{ width: `${state.progress}%` }} /></div>
        </div>
        <ol className="stage-list">
          {stages.map(([key, label]) => {
            const index = stageOrder.indexOf(key);
            const completed = currentIndex > index || state.status === "completed";
            const active = state.stage === key;
            return (
              <li className={completed ? "done" : active ? "active" : ""} key={key}>
                <span>{completed ? <CheckCircle2 size={17} /> : active ? <LoaderCircle className="spin" size={17} /> : index}</span>
                <strong>{label}</strong>
              </li>
            );
          })}
        </ol>
        <div className="process-actions">
          {state.status === "failed" && (
            <button className="primary-button" onClick={retry} disabled={busy}><RefreshCw size={17} /> Yeniden dene</button>
          )}
          <button className="danger-button" onClick={remove} disabled={busy}><Trash2 size={17} /> Kitabı sil</button>
        </div>
      </section>
    </div>
  );
}
