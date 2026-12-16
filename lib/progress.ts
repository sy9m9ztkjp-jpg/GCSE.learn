"use client";

import { useStored } from "@/lib/use-stored";
import { getStorage } from "@/lib/storage";

/** Red / amber / green confidence for one topic, keyed "subject/board/topic". */
export type Rag = "red" | "amber" | "green";

export function useRag() {
  return useStored<Record<string, Rag>>("rag", {});
}

/** Green counts fully, amber half; unrated and red count as nothing yet. */
export function progressPct(keys: string[], rag: Record<string, Rag>) {
  if (!keys.length) return 0;
  const score = keys.reduce((n, k) => n + (rag[k] === "green" ? 1 : rag[k] === "amber" ? 0.5 : 0), 0);
  return Math.round((score / keys.length) * 100);
}

export interface RecentVisit {
  key: string;
  title: string;
  subject: string;
  href: string;
  at: number;
}

/** Remembers the last topics opened, for "Continue where you left off". */
export function recordVisit(v: Omit<RecentVisit, "at">) {
  const s = getStorage();
  const list = s.get<RecentVisit[]>("recent", []).filter((x) => x.key !== v.key);
  s.set("recent", [{ ...v, at: Date.now() }, ...list].slice(0, 8));
}
