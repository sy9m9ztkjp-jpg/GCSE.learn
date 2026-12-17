"use client";

import { getStorage } from "@/lib/storage";
import { logActivity } from "@/lib/activity";
import { todayISO } from "@/lib/utils";

/*
 * XP, levels and the daily goal (Duolingo-style). XP is earned by real
 * practice: marks scored on exam questions, correct lesson and quiz answers,
 * and flashcard reviews. Saved on this device under "xp".
 */
export interface XpState {
  total: number;
  days: Record<string, number>; // XP earned per date
}
export const EMPTY_XP: XpState = { total: 0, days: {} };
export const XP_EVENT = "gcse:xp";

export const XP = {
  mark: 5, // per mark scored on an exam-style question
  lessonCorrect: 10, // per correct answer in a lesson
  lessonDone: 20, // finishing a lesson
  perfect: 15, // lesson with no mistakes
  quizCorrect: 5,
  card: 2, // per flashcard review
};

export function addXp(amount: number, reason = "") {
  if (amount <= 0) return;
  const s = getStorage();
  const cur = s.get<XpState>("xp", EMPTY_XP);
  const t = todayISO();
  s.set<XpState>("xp", { total: cur.total + amount, days: { ...cur.days, [t]: (cur.days[t] ?? 0) + amount } });
  logActivity();
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(XP_EVENT, { detail: { amount, reason } }));
}

/** Levels get gradually longer: level 2 at 100 XP, 3 at 250, 4 at 450, 5 at 700... */
export function levelFor(total: number) {
  let level = 1;
  let need = 100;
  let floor = 0;
  while (total >= floor + need) {
    floor += need;
    level++;
    need += 50;
  }
  return { level, into: total - floor, need };
}

export const LEVEL_NAMES = ["Starter", "Learner", "Reviser", "Grafter", "Scholar", "Expert", "Ace", "Master", "Legend"];
export function levelName(level: number) {
  return LEVEL_NAMES[Math.min(LEVEL_NAMES.length - 1, Math.floor((level - 1) / 3))];
}
