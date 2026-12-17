/*
 * Topic knowledge: one file per topic in content/knowledge/<subject>/<topic>.json.
 * A single file powers three things for that topic:
 *   - the revision notes (summary, sections, key terms, mistakes, exam tip)
 *   - a flashcard deck (every key term)
 *   - exam-style questions (every entry in `qs`, plus define-the-term questions)
 *
 * qs entries are tuples to keep the files short:
 *   [difficulty 1|2|3, marks, question, markScheme lines, tier?]
 * Give exactly `marks` mark-scheme lines for points-based questions. For
 * longer answers you can give more lines than marks: students then credit
 * any `marks` of them (shown as "Credit any N").
 * Everything here is original writing in the style of exam questions;
 * nothing is copied from exam boards' papers.
 */
export type KQ = [1 | 2 | 3, number, string, string[], ("f" | "h")?];

export interface Knowledge {
  /** Title when the topic isn't in any board's tree, or to show above the notes. */
  title?: string;
  /** "translate" asks for translations instead of definitions (languages). */
  termStyle?: "define" | "translate";
  summary: string;
  sections: { h: string; b: string[] }[];
  terms: [string, string][];
  mistakes?: string[];
  tip?: string;
  qs: KQ[];
}
