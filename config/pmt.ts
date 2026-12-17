/**
 * Physics & Maths Tutor (physicsandmathstutor.com) links, used as an extra
 * source of topic questions, notes and past papers. PMT's material is its
 * own (and the exam boards') copyright, so we link to it rather than copy it.
 * URLs checked against PMT's revision pages, December 2026.
 */
import type { BoardId } from "@/lib/types";

const PMT = "https://www.physicsandmathstutor.com";

type BoardLinks = Partial<Record<BoardId, string>>;

/** Board-level "questions by topic" and notes pages. */
export const PMT_REVISION: Record<string, BoardLinks> = {
  maths: { aqa: `${PMT}/maths-revision/gcse-questions-aqa/`, edexcel: `${PMT}/maths-revision/gcse-questions-edexcel/`, ocr: `${PMT}/maths-revision/gcse-questions-ocr/` },
  biology: { aqa: `${PMT}/biology-revision/gcse-aqa/`, edexcel: `${PMT}/biology-revision/gcse-edexcel/`, ocr: `${PMT}/biology-revision/gcse-ocr-a/`, "ocr-b": `${PMT}/biology-revision/gcse-ocr-b/`, eduqas: `${PMT}/biology-revision/gcse-wjec-eduqas/` },
  chemistry: { aqa: `${PMT}/chemistry-revision/gcse-aqa/`, edexcel: `${PMT}/chemistry-revision/gcse-edexcel/`, ocr: `${PMT}/chemistry-revision/gcse-ocr-a/`, "ocr-b": `${PMT}/chemistry-revision/gcse-ocr-b/`, eduqas: `${PMT}/chemistry-revision/gcse-wjec-eduqas/` },
  physics: { aqa: `${PMT}/physics-revision/gcse-aqa/`, edexcel: `${PMT}/physics-revision/gcse-edexcel/`, ocr: `${PMT}/physics-revision/gcse-ocr-a/`, "ocr-b": `${PMT}/physics-revision/gcse-ocr-b/`, eduqas: `${PMT}/physics-revision/gcse-wjec-eduqas/` },
  "english-language": { aqa: `${PMT}/english-revision/gcse-aqa-language/`, edexcel: `${PMT}/english-revision/gcse-edexcel-language/` },
  "english-literature": { aqa: `${PMT}/english-revision/gcse-aqa/`, edexcel: `${PMT}/english-revision/gcse-edexcel/`, ocr: `${PMT}/english-revision/gcse-ocr/`, eduqas: `${PMT}/english-revision/gcse-eduqas/` },
  geography: { aqa: `${PMT}/geography-revision/gcse-aqa/`, edexcel: `${PMT}/geography-revision/gcse-edexcel-a/`, "edexcel-b": `${PMT}/geography-revision/gcse-edexcel-b/` },
  "computer-science": { aqa: `${PMT}/computer-science-revision/gcse-aqa/`, ocr: `${PMT}/computer-science-revision/gcse-ocr/` },
};

/** Past-paper pages by subject (all boards on one page). */
export const PMT_PAPERS: Record<string, string> = {
  maths: `${PMT}/past-papers/gcse-maths/`,
  biology: `${PMT}/past-papers/gcse-biology/`,
  chemistry: `${PMT}/past-papers/gcse-chemistry/`,
  physics: `${PMT}/past-papers/gcse-physics/`,
  "english-language": `${PMT}/past-papers/gcse-english-language/`,
  "english-literature": `${PMT}/past-papers/gcse-english-literature/`,
  geography: `${PMT}/past-papers/gcse-geography/`,
  "computer-science": `${PMT}/past-papers/gcse-computer-science/`,
};

/** Maths notes and worksheets by content area, keyed by our maths paper (area) id. */
export const PMT_MATHS_AREAS: Record<string, string> = {
  number: `${PMT}/maths-revision/gcse-number/`,
  algebra: `${PMT}/maths-revision/gcse-algebra/`,
  ratio: `${PMT}/maths-revision/gcse-ratio-proportion-and-rates-of-change/`,
  geometry: `${PMT}/maths-revision/gcse-geometry-and-measures/`,
  probability: `${PMT}/maths-revision/gcse-probability/`,
  statistics: `${PMT}/maths-revision/gcse-statistics/`,
};

/** Combined Science topics map onto the separate sciences on PMT. */
export function pmtFor(subject: string, board: BoardId) {
  const s = subject === "combined-science" ? null : subject;
  if (subject === "combined-science") {
    return { revision: PMT_REVISION.biology?.[board], papers: PMT_PAPERS.biology, combined: true };
  }
  return { revision: s ? PMT_REVISION[s]?.[board] : undefined, papers: s ? PMT_PAPERS[s] : undefined, combined: false };
}
