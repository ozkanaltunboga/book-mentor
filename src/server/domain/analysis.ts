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

const CHAPTER_HEADING = /^(bölüm|bolum|chapter|kısım|kisim|part)\s+[\divxlc]+[:.\s-]/i;
const CHAPTER_PREFIX = /^(bölüm|bolum|chapter|kısım|kisim|part)\s+[\divxlc]+[:.\s-]*/i;
const NARRATIVE_CHAPTER_REFERENCE = /\bthis\s+(chapter|part)\b|\bbu\s+(bölüm|kısım)\b/i;
const MAX_CHAPTER_MINUTES = 480;

interface TitleCandidate {
  title: string;
  canonicalTitle: string;
  explicit: boolean;
  tableOfContents: boolean;
}

function linesOf(page: string): string[] {
  return page.split(/\r?\n/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function isTableOfContents(lines: string[]): boolean {
  if (lines.some((line) => /^(içindekiler|contents|table of contents)$/i.test(line))) {
    return true;
  }
  const chapterEntries = lines.filter((line) => CHAPTER_HEADING.test(line)).length;
  if (chapterEntries >= 3) return true;
  const entries = lines.filter((line) =>
    /^(?:chapter|part|bölüm|bolum|kısım|kisim)\b.{3,}\s(?:\.{2,}\s*)?\d{1,4}$/i.test(line),
  ).length;
  return entries >= 6 && entries / lines.length >= 0.35;
}

function normalizeTitle(line: string, explicit: boolean): string {
  const normalized = line.replace(/\s+/g, " ").trim();
  if (!explicit) return normalized.replace(/\s+\d{2,4}$/, "").trim() || normalized;
  return normalized.replace(/\s+\d{2,4}$/, "").trim();
}

function canonicalTitle(title: string): string {
  return title
    .toLocaleLowerCase("tr")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function titleCandidate(page: string, pageNumber: number): TitleCandidate {
  const lines = linesOf(page);
  const tableOfContents = isTableOfContents(lines);
  const explicitLine = tableOfContents
    ? undefined
    : lines.slice(0, 6).find((line) =>
      CHAPTER_HEADING.test(line) && !NARRATIVE_CHAPTER_REFERENCE.test(line),
    );
  const short = lines.find((line) =>
    line.length >= 4
    && line.length <= 80
    && !/^[\divxlc]+$/i.test(line)
    && !/[.!?]$/.test(line),
  );
  const explicit = Boolean(explicitLine);
  const title = normalizeTitle(explicitLine ?? short ?? `Bölüm ${pageNumber}`, explicit);
  return { title, canonicalTitle: canonicalTitle(title), explicit, tableOfContents };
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
  const explicitStarts: number[] = [];
  let previousTitle = "";
  candidates.forEach((candidate, index) => {
    if (!candidate.explicit || candidate.canonicalTitle === previousTitle) return;
    explicitStarts.push(index);
    previousTitle = candidate.canonicalTitle;
  });
  const contentPages = candidates
    .map((candidate, index) => candidate.tableOfContents ? -1 : index)
    .filter((index) => index >= 0);
  const starts = explicitStarts.length
    ? explicitStarts
    : contentPages.filter((_, index) => index % 12 === 0);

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
        title: title.replace(CHAPTER_PREFIX, "").trim() || title,
        concepts: concepts.length ? concepts : ["temel kavram"],
        estimatedMinutes: Math.min(
          MAX_CHAPTER_MINUTES,
          Math.max(5, Math.ceil(groupedText.split(/\s+/).length / 180) * 5),
        ),
        difficulty: Math.min(5, Math.max(1, Math.ceil(new Set(groupedText.match(/\b\w{9,}\b/gu) ?? []).size / 12))),
        quote: groupedText.replace(/\s+/g, " ").slice(0, 700),
      },
    };
  });
}
