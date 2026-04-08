import fs from "fs";
import path from "path";

export interface Part {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  content: string;
  wordCount: number;
  readingMinutes: number;
}

const PART_TITLES: Record<number, string> = {
  1: "The Foundational Philosophy of Marketing",
  2: "The Complete Strategic Foundation",
  3: "The Complete Awareness and Funnel System",
  4: "The Complete Brand System",
  5: "The Complete Consumer Psychology System",
  6: "The Complete Value Proposition System",
  7: "The Complete Marketing Mix System",
  8: "The Complete Content Marketing System",
  9: "The Complete Digital Marketing System",
  10: "The Complete Brand Building vs. Sales Activation System",
  11: "The Complete Ehrenberg-Bass Marketing Science System",
  12: "The Complete Marketing Measurement System",
  13: "The Complete Competitive Strategy System",
  14: "The Complete Go-to-Market System",
  15: "The Complete Customer Lifetime Value and Retention System",
  16: "The Complete Marketing Organization System",
  17: "The Complete Historical Master Principles System",
  18: "The Complete Marketing Frameworks Library",
  19: "The Complete Marketing Strategy Playbooks",
  20: "The Complete AI-Ready Marketing Prompt Library",
};

const SHORT_TITLES: Record<number, string> = {
  1: "Philosophy",
  2: "Strategy",
  3: "Awareness & Funnel",
  4: "Brand",
  5: "Consumer Psychology",
  6: "Value Proposition",
  7: "Marketing Mix",
  8: "Content Marketing",
  9: "Digital Marketing",
  10: "Brand vs. Activation",
  11: "Marketing Science",
  12: "Measurement",
  13: "Competitive Strategy",
  14: "Go-to-Market",
  15: "CLV & Retention",
  16: "Organization",
  17: "Master Principles",
  18: "Frameworks Library",
  19: "Strategy Playbooks",
  20: "AI Prompt Library",
};

function parseContent(): Part[] {
  const filePath = path.join(process.cwd(), "content.md");
  const raw = fs.readFileSync(filePath, "utf-8");

  // Split on "# PART N" headers
  const partRegex = /^# PART (\d+)/m;
  const sections = raw.split(/(?=^# PART \d+)/m).filter((s) => partRegex.test(s));

  return sections.map((section) => {
    const match = section.match(/^# PART (\d+)/);
    const num = match ? parseInt(match[1], 10) : 0;

    // Remove the "# PART N — TITLE" header line since we render it separately
    const content = section.replace(/^# PART \d+[^\n]*\n+---*\n*/m, "").trim();
    const wordCount = content.split(/\s+/).length;
    const readingMinutes = Math.ceil(wordCount / 220);

    return {
      number: num,
      slug: `part-${num}`,
      title: PART_TITLES[num] || `Part ${num}`,
      shortTitle: SHORT_TITLES[num] || `Part ${num}`,
      content,
      wordCount,
      readingMinutes,
    };
  });
}

let cachedParts: Part[] | null = null;

export function getAllParts(): Part[] {
  if (!cachedParts) {
    cachedParts = parseContent();
  }
  return cachedParts;
}

export function getPartBySlug(slug: string): Part | undefined {
  return getAllParts().find((p) => p.slug === slug);
}

export function getPartMeta() {
  return getAllParts().map(({ content: _c, ...meta }) => meta);
}
