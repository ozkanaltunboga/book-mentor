"use client";

import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Topic = { id: string; title: string; estimatedMinutes: number; difficulty: number };

export function buildDurationChartData(topics: Topic[]) {
  return topics.map((topic, index) => ({
    ...topic,
    chartLabel: String(index + 1).padStart(2, "0"),
  }));
}

export function AnalysisCharts({ topics }: { topics: Topic[] }) {
  const durationData = buildDurationChartData(topics);
  const difficulty = [1, 2, 3, 4, 5].map((level) => ({
    name: `Seviye ${level}`,
    value: topics.filter((topic) => topic.difficulty === level).length,
  })).filter((item) => item.value);
  const colors = ["#a8e6cf", "#ffd166", "#ff9f75", "#8fb8de", "#b9a7e8"];

  return (
    <div className="chart-grid">
      <article className="chart-card">
        <div className="card-heading">
          <div><span>BÖLÜM YOĞUNLUĞU</span><h2>Tahmini çalışma süresi</h2></div>
          <small>Dakika</small>
        </div>
        <div className="chart-frame" role="img" aria-label="Konuların tahmini çalışma süreleri çubuk grafiği">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={durationData} margin={{ left: -24, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e2dc" />
              <XAxis
                dataKey="chartLabel"
                interval="preserveStartEnd"
                minTickGap={18}
                tick={{ className: "duration-chart-label", fontSize: 11 }}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                cursor={{ fill: "#f2f0e9" }}
                formatter={(value) => [`${value} dk`, "Tahmini süre"]}
                labelFormatter={(label) => {
                  const topic = durationData.find((item) => item.chartLabel === String(label));
                  return topic ? `${topic.chartLabel} · ${topic.title}` : String(label);
                }}
              />
              <Bar dataKey="estimatedMinutes" fill="#263f37" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-note">
          Bölümler kaynak sırasıyla numaralandırıldı. Tam başlık ve süre için çubuğun üzerine gel.
        </p>
      </article>
      <article className="chart-card compact">
        <div className="card-heading">
          <div><span>ZORLUK HARİTASI</span><h2>İçerik dağılımı</h2></div>
        </div>
        <div className="chart-frame" role="img" aria-label="Konu zorluk dağılımı halka grafiği">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={difficulty} dataKey="value" nameKey="name" innerRadius={58} outerRadius={86} paddingAngle={3}>
                {difficulty.map((item, index) => <Cell key={item.name} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="legend">
          {difficulty.map((item, index) => (
            <span key={item.name}><i style={{ background: colors[index % colors.length] }} />{item.name}: {item.value}</span>
          ))}
        </div>
      </article>
    </div>
  );
}
