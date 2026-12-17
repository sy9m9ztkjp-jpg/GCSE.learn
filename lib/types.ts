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

export type TextGroup = "shakespeare" | "novel" | "modern" | "poetry" | "unseen";
export const TEXT_GROUPS: { id: Exclude<TextGroup, "unseen">; label: string; hint: string }[] = [
  { id: "shakespeare", label: "Shakespeare play", hint: "Usually one" },
  { id: "novel", label: "19th-century novel", hint: "Usually one" },
  { id: "modern", label: "Modern text", hint: "Usually one" },
  { id: "poetry", label: "Poetry", hint: "Your anthology cluster" },
];

export interface Topic {
  id: string;
  title: string;
  /** Reference in the board's specification, e.g. "4.1.1". */
  specRef?: string;
  /** Set-text subjects (English Literature): what kind of text this is. Schools pick one or more per kind. */
  group?: TextGroup;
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

export type YearGroup = 9 | 10 | 11 | "resit";
export type TierChoice = "foundation" | "higher" | "unsure";

/** What the student told us during setup. Saved through lib/storage. */
export interface Profile {
  name: string;
  /** School year, which tells us which summer their exams are in. */
  yearGroup?: YearGroup;
  subjects: { id: string; board: BoardId }[];
  /** Tier for tiered subjects (maths, sciences, languages), keyed by subject id. */
  tiers?: Record<string, TierChoice>;
  /** Set texts the student studies, by subject id (topic ids). Unset means show everything. */
  texts?: Record<string, string[]>;
  onboarded: boolean;
}

export const EMPTY_PROFILE: Profile = { name: "", subjects: [], onboarded: false };

/** Subjects with Foundation and Higher tiers. */
export const TIERED = ["maths", "combined-science", "biology", "chemistry", "physics", "french", "spanish", "german", "statistics"];

/**
 * Whether a topic is part of this student's course. Only set-text topics can
 * be hidden; unseen poetry and every non-text topic always show.
 */
export function inMyCourse(p: Profile, subject: string, topicId: string, group?: TextGroup) {
  const chosen = p.texts?.[subject];
  if (!chosen?.length) return true;
  if (group === "unseen") return true;
  if (group) return chosen.includes(topicId);
  return true;
}

/** Setup is complete only when every required question has an answer. */
export function isSetUp(p: Profile) {
  const litAnswered = !p.subjects.some((s) => s.id === "english-literature") || p.texts?.["english-literature"] !== undefined;
  return p.onboarded && !!p.yearGroup && p.subjects.length > 0 && litAnswered;
}

/** Lightweight subject info that is safe to pass to client components. */
export type SubjectSummary = Pick<Subject, "id" | "name" | "icon" | "group" | "order"> & { boards: BoardId[] };
