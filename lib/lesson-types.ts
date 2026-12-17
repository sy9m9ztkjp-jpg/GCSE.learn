import type { BankQuestion } from "@/lib/practice-types";

export interface McqItem {
  kind: "mcq";
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explain?: string;
}
export interface WrittenItem {
  kind: "written";
  id: string;
  q: BankQuestion;
}
export type LessonItem = McqItem | WrittenItem;

export interface LessonResult {
  best: number; // best accuracy, 0 to 1
  times: number;
  at: string;
}

/** Mastery from 0 to 3 crowns: one per lesson finished at 80% or better, up to 3. */
export function crowns(r?: LessonResult & { good?: number }) {
  return Math.min(3, r?.good ?? 0);
}
