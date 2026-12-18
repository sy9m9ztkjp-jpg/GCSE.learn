/**
 * Content schema. Every subject lives in content/subjects/<id>/subject.json.
 * Hierarchy: Subject → Exam board → Paper/Component → Topic → Subtopic.
 */
/**
 * Exam boards. Some boards run two versions of a subject (OCR Geography A and
 * B, OCR History A and B, OCR Gateway and Twenty First Century sciences,
 * Edexcel Geography A and B...). The second version is its own board id
 * ending in "-b"; BoardSpec.label gives each version its full name.
 */
export type BoardId = "aqa" | "aqa-b" | "edexcel" | "edexcel-b" | "ocr" | "ocr-b" | "eduqas" | "eduqas-b";

export const BOARDS: Record<BoardId, { name: string; short: string }> = {
  aqa: { name: "AQA", short: "AQA" },
  edexcel: { name: "Pearson Edexcel", short: "Edexcel" },
  ocr: { name: "OCR", short: "OCR" },
  eduqas: { name: "WJEC Eduqas", short: "Eduqas" },
  "aqa-b": { name: "AQA (Specification B)", short: "AQA B" },
  "edexcel-b": { name: "Pearson Edexcel (Specification B)", short: "Edexcel B" },
  "ocr-b": { name: "OCR (Specification B)", short: "OCR B" },
  "eduqas-b": { name: "WJEC Eduqas (Specification B)", short: "Eduqas B" },
};

/** The organisation behind a board id, for links and past papers. */
export const BOARD_FAMILY: Record<BoardId, "aqa" | "edexcel" | "ocr" | "eduqas"> = {
  aqa: "aqa", "aqa-b": "aqa", edexcel: "edexcel", "edexcel-b": "edexcel", ocr: "ocr", "ocr-b": "ocr", eduqas: "eduqas", "eduqas-b": "eduqas",
};

/** Short label for a board on one subject, e.g. "OCR A" or "OCR B (21st Century)". */
export function boardLabel(board: BoardId, labels?: Partial<Record<BoardId, string>>) {
  return labels?.[board] ?? BOARDS[board].short;
}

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
  /**
   * Shared knowledge this topic uses for notes, flashcards and questions:
   * topic ids in the same subject, or "subject/topic" (e.g. Combined Science
   * topics draw on "biology/cell-biology").
   */
  draws?: string[];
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
  /** Short name when a board offers more than one version, e.g. "OCR A (Gateway)". */
  label?: string;
  papers: Paper[];
}

export interface Subject {
  id: string;
  name: string;
  /** A Lucide icon name; see lib/icons.ts for the allowed set. */
  icon: string;
  group: "core" | "science" | "humanities" | "languages" | "social" | "creative" | "technical";
  order: number;
  /** GCSE (default) or A-level. */
  level?: Level;
  boards: Partial<Record<BoardId, BoardSpec>>;
}

export type Level = "gcse" | "alevel";
export const LEVELS: Record<Level, string> = { gcse: "GCSE", alevel: "A-level" };

export type YearGroup = 9 | 10 | 11 | 12 | 13 | "resit";
export type TierChoice = "foundation" | "higher" | "unsure";

/** What the student told us during setup. Saved through lib/storage. */
export interface Profile {
  name: string;
  /** Public display name for leaderboards. Never a full real name. */
  username?: string;
  /** School name, used for the school XP leaderboard. */
  school?: string;
  /** GCSE or A-level. Older profiles without it are GCSE. */
  level?: Level;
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
  return p.onboarded && !!p.yearGroup && p.subjects.length > 0 && litAnswered && !!p.username && !!p.school;
}

/** Lightweight subject info that is safe to pass to client components. */
export type SubjectSummary = Pick<Subject, "id" | "name" | "icon" | "group" | "order" | "level"> & {
  boards: BoardId[];
  /** Board labels where a subject has A and B versions. */
  labels?: Partial<Record<BoardId, string>>;
};
