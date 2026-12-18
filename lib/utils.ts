import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CSSProperties } from "react";

/** Merge Tailwind classes, letting later ones win (shadcn convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** CSS custom property that scopes `bg-subject` / `text-subject` to one subject. */
export function subjectStyle(subjectId: string): CSSProperties {
  // A-level subjects share their GCSE colour; new subjects fall back to sky blue.
  const base = subjectId.replace(/^alevel-/, "").replace(/^further-maths$/, "maths");
  return { ["--subject" as string]: `var(--subject-${base}, var(--band-sky))` };
}

/** Today's date as YYYY-MM-DD in the student's local time zone (never UTC). */
export function todayISO(d = new Date()) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Whole days from today until an ISO date (local time). Negative if past. */
export function daysUntil(iso: string, from = new Date()) {
  const [y, m, d] = iso.split("-").map(Number);
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round((new Date(y, m - 1, d).getTime() - start.getTime()) / 86_400_000);
}
