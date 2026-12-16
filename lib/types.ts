/**
 * Content schema. Every subject lives in content/subjects/<id>/subject.json.
 * Hierarchy: Subject → Exam board → Paper/Component → Topic → Subtopic.
 */
export type BoardId = "aqa" | "edexcel" | "ocr" | "eduqas";

export const BOARDS: Record<BoardId, { name: string; short: string }> = {
  aqa: { name: "AQA", short: "AQA" },
  edexcel: { name: "Pearson Edexcel", short: "Edexcel" },
  ocr: { name: "OCR", short: "OCR" },
  eduqas: { name: "WJEC Eduqas", short: "Eduqas" },
};

export interface Subtopic {
  id: string;
  title: string;
}

export interface Topic {
  id: string;
  title: string;
  /** Reference in the board's specification, e.g. "4.1.1". */
  specRef?: string;
  subtopics?: Subtopic[];
}

export interface Paper {
  id: string;
  name: string; // e.g. "Paper 1: Cell biology, organisation…"
  topics: Topic[];
}

export interface BoardSpec {
  /** Specification code, e.g. "8461" for AQA Biology. */
  specCode?: string;
  /** Link to the official specification page. */
  specUrl?: string;
  /** One or two sentences on how the exams are structured for this board. */
  examNote?: string;
  papers: Paper[];
}

export interface Subject {
  id: string;
  name: string;
  /** A Lucide icon name; see lib/icons.ts for the allowed set. */
  icon: string;
  group: "core" | "science" | "humanities" | "languages" | "social" | "creative" | "technical";
  order: number;
  boards: Partial<Record<BoardId, BoardSpec>>;
}

/** What the student picked during onboarding. Saved through lib/storage. */
export interface Profile {
  name: string;
  subjects: { id: string; board: BoardId }[];
  onboarded: boolean;
}

export const EMPTY_PROFILE: Profile = { name: "", subjects: [], onboarded: false };

/** Lightweight subject info that is safe to pass to client components. */
export type SubjectSummary = Pick<Subject, "id" | "name" | "icon" | "group" | "order"> & { boards: BoardId[] };
