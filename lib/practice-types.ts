/*
 * Practice content types, shared by the server loaders and client components.
 *
 * Questions: content/questions/<subject>/<board|all>/<topic>.json
 *   Use the folder "all" when a question suits every board (e.g. maths).
 *   Every mark-scheme line is worth exactly one mark so students can self-mark.
 * Papers:    content/papers/<board>/<subject>.json (links only, never the PDFs).
 */
export type Tier = "foundation" | "higher" | "both";

export interface QuestionPart {
  label?: string; // "a", "b"…
  text: string;
  marks: number;
  answer: string;
  markScheme: string[]; // one line per mark, e.g. "M1 …", "A1 …"
  /** Multiple choice: the options, one of which equals `answer`. Marked instantly. */
  choices?: string[];
}

export interface Question {
  id: string;
  tier: Tier;
  difficulty: 1 | 2 | 3;
  calculator: boolean;
  parts: QuestionPart[];
  solution?: string[];
}

/** A question plus where it lives, as sent to the client. */
export interface BankQuestion extends Question {
  subject: string;
  board: string; // a board id, or "all"
  topic: string;
  topicTitle: string;
}

export const DIFFICULTY = { 1: "Warm-up", 2: "Exam standard", 3: "Challenge" } as const;

export interface PaperEntry {
  key: string; // stable id used to save progress
  subject: string;
  board: string;
  year: number;
  season: string;
  code: string;
  name: string;
  tier?: string;
  maxMarks?: number;
  link: string; // the board's official past-paper page
}

/** Saved self-marking result for one question. */
export interface QuestionResult {
  score: number;
  max: number;
  at: string; // YYYY-MM-DD
}

/** Saved status for one past paper. */
export interface PaperResult {
  done: boolean;
  score?: number;
  max?: number;
}
