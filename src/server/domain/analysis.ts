const STOP_WORDS = new Set([
  "ve", "veya", "ile", "için", "bir", "bu", "şu", "olan", "olarak", "daha",
  "çok", "gibi", "ancak", "fakat", "çünkü", "de", "da", "ki", "her", "the",
  "and", "that", "this", "from", "with", "are", "was", "into",
]);

export interface AnalyzedChapter {
  title: string;
  orderIndex: number;
  startPage: number;
  endPage: number;
  confidence: number;
  topic: {
    title: string;
    concepts: string[];
    estimatedMinutes: number;
    difficulty: number;
    quote: string;
  };
}

function titleCandidate(page: string, pageNumber: number): { title: string; explicit: boolean } {
  const lines = page.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const explicit = lines.find((line) =>
    /^(bölüm|bolum|chapter|kısım|kisim|part)\s+[\divxlc]+[:.\s-]/i.test(line),
  );
  const short = lines.find((line) => line.length >= 4 && line.length <= 80 && !/[.!?]$/.test(line));
  return { title: explicit ?? short ?? `Bölüm ${pageNumber}`, explicit: Boolean(explicit) };
}

function topConcepts(text: string): string[] {
  const counts = new Map<string, number>();
  for (const raw of text.toLocaleLowerCase("tr").match(/[\p{L}\p{N}]{4,}/gu) ?? []) {
    if (STOP_WORDS.has(raw)) continue;
    counts.set(raw, (counts.get(raw) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr"))
    .slice(0, 5)
    .map(([word]) => word);
}

export function analyzePages(pages: string[]): AnalyzedChapter[] {
  if (!pages.length) return [];
  const candidates = pages.map((page, index) => titleCandidate(page, index + 1));
  const explicitStarts = candidates
    .map((candidate, index) => candidate.explicit ? index : -1)
    .filter((index) => index >= 0);
  const starts = explicitStarts.length
    ? [...new Set([0, ...explicitStarts])]
    : Array.from({ length: Math.ceil(pages.length / 12) }, (_, index) => index * 12);

  return starts.map((startIndex, groupIndex) => {
    const endIndex = (starts[groupIndex + 1] ?? pages.length) - 1;
    const groupedText = pages.slice(startIndex, endIndex + 1).join("\n\n");
    const candidate = candidates[startIndex];
    const title = candidate.title;
    const concepts = topConcepts(groupedText);
    return {
      title,
      orderIndex: groupIndex,
      startPage: startIndex + 1,
      endPage: endIndex + 1,
      confidence: candidate.explicit ? 0.92 : 0.68,
      topic: {
        title: title.replace(/^(bölüm|bolum|chapter|kısım|kisim|part)\s+[\divxlc]+[:.\s-]*/i, "").trim() || title,
        concepts: concepts.length ? concepts : ["temel kavram"],
        estimatedMinutes: Math.max(5, Math.ceil(groupedText.split(/\s+/).length / 180) * 5),
        difficulty: Math.min(5, Math.max(1, Math.ceil(new Set(groupedText.match(/\b\w{9,}\b/gu) ?? []).size / 12))),
        quote: groupedText.replace(/\s+/g, " ").slice(0, 700),
      },
    };
  });
}
