"use client";

import { useRef, useState } from "react";
import { FileText, LoaderCircle, UploadCloud } from "lucide-react";
import { useRouter } from "next/navigation";

export function UploadBook() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit() {
    if (!file) return;
    setStatus("uploading");
    setMessage("PDF güvenle çıkarılıyor ve öğrenme yapısı hazırlanıyor…");
    const form = new FormData();
    form.set("file", file);
    try {
      const response = await fetch("/api/books", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message ?? "Yükleme başarısız.");
      router.push(`/books/${data.id}`);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Yükleme başarısız.");
    }
  }

  return (
    <div className="upload-control">
      <button
        type="button"
        className={`dropzone ${file ? "has-file" : ""}`}
        onClick={() => inputRef.current?.click()}
        disabled={status === "uploading"}
      >
        {file ? <FileText size={34} /> : <UploadCloud size={34} />}
        <strong>{file ? file.name : "PDF seç veya buraya bırak"}</strong>
        <span>{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : "Yalnızca .pdf"}</span>
      </button>
      <input
        ref={inputRef}
        className="visually-hidden"
        type="file"
        accept="application/pdf,.pdf"
        onChange={(event) => setFile(event.target.files?.[0] ?? null)}
      />
      <button className="primary-button" onClick={submit} disabled={!file || status === "uploading"}>
        {status === "uploading" && <LoaderCircle className="spin" size={18} />}
        {status === "uploading" ? "Analiz ediliyor" : "Kitabı analiz et"}
      </button>
      {message && <p className={`form-message ${status}`} role="status">{message}</p>}
    </div>
  );
}
