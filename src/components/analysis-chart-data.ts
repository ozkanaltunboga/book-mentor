export type DurationChartTopic = {
  id: string;
  title: string;
  estimatedMinutes: number;
  difficulty: number;
};

export function buildDurationChartData(topics: DurationChartTopic[]) {
  return topics.map((topic, index) => ({
    ...topic,
    chartLabel: String(index + 1).padStart(2, "0"),
  }));
}