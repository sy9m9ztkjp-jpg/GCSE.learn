/**
 * Spaced repetition using SM-2 (the algorithm behind SuperMemo and Anki).
 * Each card keeps an ease factor and an interval; a good answer pushes the
 * next review further away, a lapse brings it back to tomorrow.
 */
import { todayISO } from "@/lib/utils";

export type Grade = "again" | "hard" | "good" | "easy";

export interface CardState {
  ef: number; // ease factor, starts at 2.5, never below 1.3
  interval: number; // days until the next review
  reps: number; // successful reviews in a row
  due: string; // YYYY-MM-DD
  lapses: number;
}

const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };

function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  return todayISO(new Date(y, m - 1, d + days));
}

export function review(prev: CardState | undefined, grade: Grade, today = todayISO()): CardState {
  const s: CardState = prev ?? { ef: 2.5, interval: 0, reps: 0, due: today, lapses: 0 };
  const q = QUALITY[grade];
  if (q < 3) {
    // Forgotten: start the run again and see it again today.
    return { ...s, reps: 0, interval: 0, due: today, lapses: s.lapses + 1, ef: Math.max(1.3, s.ef - 0.2) };
  }
  const ef = Math.max(1.3, s.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  let interval = s.reps === 0 ? 1 : s.reps === 1 ? 6 : Math.round(s.interval * ef);
  if (grade === "hard") interval = Math.max(1, Math.round(interval * 0.6));
  if (grade === "easy") interval = Math.round(interval * 1.3) + (s.reps === 0 ? 2 : 0);
  return { ef, interval, reps: s.reps + 1, due: addDays(today, interval), lapses: s.lapses };
}

/** Text for the rating buttons, e.g. "1d", "6d", "3w". */
export function previewInterval(prev: CardState | undefined, grade: Grade) {
  const next = review(prev, grade);
  const d = next.interval;
  if (d === 0) return "now";
  if (d < 14) return `${d}d`;
  if (d < 60) return `${Math.round(d / 7)}w`;
  return `${Math.round(d / 30)}mo`;
}

export function isDue(state: CardState | undefined, today = todayISO()) {
  return !!state && state.due <= today;
}

/** A card counts as learned once its interval reaches three weeks. */
export function isLearned(state: CardState | undefined) {
  return !!state && state.interval >= 21;
}
