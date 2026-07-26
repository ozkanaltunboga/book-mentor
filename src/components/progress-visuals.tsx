"use client";

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip } from "recharts";

type Topic = { id: string; title: string; mastery: number | null; contentProgress: number | null };

export function ProgressVisuals({ topics }: { topics: Topic[] }) {
  const radar = topics.slice(0, 6).map((topic) => ({
    subject: topic.title.slice(0, 18),
    mastery: topic.mastery ?? 0,
    fullMark: 100,
  }));
  return (
    <div className="progress-grid">
      <article className="chart-card">
        <div className="card-heading"><div><span>BECERİ PROFİLİ</span><h2>Konu bazlı hâkimiyet</h2></div></div>
        <div className="chart-frame tall" role="img" aria-label="Konu bazlı hâkimiyet radar grafiği">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radar}>
              <PolarGrid stroke="#d8d6cf" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <Radar dataKey="mastery" stroke="#315d4f" fill="#86c8b2" fillOpacity={0.55} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </article>
      <article className="chart-card">
        <div className="card-heading"><div><span>KONU ISI HARİTASI</span><h2>Güçlü ve zayıf alanlar</h2></div></div>
        <div className="heatmap">
          {topics.map((topic) => {
            const mastery = topic.mastery ?? 0;
            const status = mastery >= 70 ? "strong" : mastery >= 30 ? "developing" : mastery > 0 ? "weak" : "not-started";
            return (
              <div className={`heat-cell ${status}`} key={topic.id}>
                <span>{topic.title}</span><strong>%{Math.round(mastery)}</strong>
                <small>{status === "strong" ? "Güçlü" : status === "developing" ? "Gelişiyor" : status === "weak" ? "Zayıf" : "Başlanmadı"}</small>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
