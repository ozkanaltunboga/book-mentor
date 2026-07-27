import { describe, expect, it } from "vitest";
import { buildDurationChartData } from "@/components/analysis-chart-data";

describe("buildDurationChartData", () => {
  it("uzun konu başlıklarını korurken eksen için kısa sıra kodları üretir", () => {
    const topics = Array.from({ length: 39 }, (_, index) => ({
      id: `topic-${index + 1}`,
      title: `Okunması gereken oldukça uzun bölüm başlığı ${index + 1}`,
      estimatedMinutes: (index + 1) * 5,
      difficulty: 3,
    }));

    const chartData = buildDurationChartData(topics);

    expect(chartData[0]).toMatchObject({
      chartLabel: "01",
      title: "Okunması gereken oldukça uzun bölüm başlığı 1",
    });
    expect(chartData.at(-1)).toMatchObject({
      chartLabel: "39",
      title: "Okunması gereken oldukça uzun bölüm başlığı 39",
    });
  });
});