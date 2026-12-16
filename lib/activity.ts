"use client";

import { getStorage } from "@/lib/storage";
import { todayISO } from "@/lib/utils";

/**
 * Study days, used for the streak. Any real revision action (rating a
 * flashcard, finishing a quiz, saving a score, ticking a paper) logs today.
 */
export function logActivity() {
  const s = getStorage();
  const days = s.get<string[]>("activity", []);
  const t = todayISO();
  if (!days.includes(t)) s.set("activity", [...days, t].slice(-400));
}

/** Consecutive study days ending today (or yesterday, so a streak survives until bedtime). */
export function streakFrom(days: string[], today = new Date()) {
  const set = new Set(days);
  const d = new Date(today);
  if (!set.has(todayISO(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(todayISO(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
