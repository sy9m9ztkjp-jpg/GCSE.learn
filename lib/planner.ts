"use client";

import { EXAMS, PAPER_DATES_YEAR, examYearFor, type ExamPaper } from "@/config/exams";
import { inMyCourse, type Profile } from "@/lib/types";
import type { Rag } from "@/lib/progress";
import { daysUntil, todayISO } from "@/lib/utils";

export interface Session {
  id: string;
  date: string; // YYYY-MM-DD
  subject: string;
  title: string;
  href?: string;
  minutes: number;
  done: boolean;
}

export interface CustomExam {
  id: string;
  subject: string;
  paper: string;
  date: string;
}

export interface PlanSettings {
  weekday: number; // sessions per school day
  weekend: number; // sessions per weekend day
}

export const DEFAULT_SETTINGS: PlanSettings = { weekday: 2, weekend: 3 };

export interface MyExam {
  id: string;
  subject: string;
  paper: string;
  date: string;
  session?: "AM" | "PM";
  custom: boolean;
}

/** The student's exams: timetable entries for their subjects and boards, plus any they added. */
export function myExams(profile: Profile, custom: CustomExam[]): MyExam[] {
  // Paper-by-paper dates only exist for the confirmed year; younger students
  // see the series dates (estimated) until their timetable is published.
  const sameYear = examYearFor(profile.yearGroup) === PAPER_DATES_YEAR;
  const fromConfig = (sameYear ? EXAMS : []).filter((e: ExamPaper) =>
    profile.subjects.some((s) => s.id === e.subject && e.boards.includes(s.board)),
  ).map((e) => ({ id: `${e.subject}-${e.paper}-${e.date}`, subject: e.subject, paper: e.paper, date: e.date, session: e.session, custom: false }));
  return [...fromConfig, ...custom.map((c) => ({ ...c, custom: true }))].sort((a, b) => a.date.localeCompare(b.date));
}

/** Monday of the week containing `d`, as YYYY-MM-DD. */
export function weekStart(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (x.getDay() + 6) % 7; // Monday = 0
  x.setDate(x.getDate() - day);
  return todayISO(x);
}

export function addDays(iso: string, n: number) {
  const [y, m, d] = iso.split("-").map(Number);
  return todayISO(new Date(y, m - 1, d + n));
}

interface TopicLite {
  key: string;
  subject: string;
  board: string;
  title: string;
  href: string;
  topic: string;
  group?: import("./types").TextGroup;
}

/**
 * Suggests a week of revision. Each topic gets a weight from its confidence
 * rating (red highest, green lowest) multiplied by how soon that subject's
 * next exam is, then sessions are dealt out across the days, never the same
 * subject twice in one day where it can be avoided. Every day also gets a
 * short flashcard review.
 */
export function suggestWeek(opts: {
  start: string;
  profile: Profile;
  topics: TopicLite[];
  rag: Record<string, Rag>;
  exams: MyExam[];
  settings: PlanSettings;
}): Session[] {
  const { start, profile, topics, rag, exams, settings } = opts;
  const today = todayISO();
  const mine = topics.filter(
    (t) => profile.subjects.some((s) => s.id === t.subject && s.board === t.board) && inMyCourse(profile, t.subject, t.topic, t.group),
  );
  if (!mine.length) return [];

  const ragWeight = (k: string) => (rag[k] === "red" ? 3 : rag[k] === "amber" ? 2 : rag[k] === "green" ? 0.4 : 1.5);
  const urgency = (subject: string) => {
    const next = exams.find((e) => e.subject === subject && e.date >= today);
    const days = next ? Math.max(daysUntil(next.date), 3) : 120;
    return 1 + 60 / days;
  };
  const ranked = mine
    .map((t) => ({ t, w: ragWeight(t.key) * urgency(t.subject) }))
    .sort((a, b) => b.w - a.w)
    .map((x) => x.t);

  const sessions: Session[] = [];
  let i = 0;
  for (let d = 0; d < 7; d++) {
    const date = addDays(start, d);
    if (date < today) continue;
    const slots = d >= 5 ? settings.weekend : settings.weekday;
    const used = new Set<string>();
    for (let s = 0; s < slots; s++) {
      // Prefer a subject not already used today.
      let tries = 0;
      while (tries < ranked.length && used.has(ranked[i % ranked.length].subject)) {
        i++;
        tries++;
      }
      const t = ranked[i % ranked.length];
      i++;
      used.add(t.subject);
      sessions.push({ id: `${date}-${s}-${t.key}`, date, subject: t.subject, title: t.title, href: t.href, minutes: 30, done: false });
    }
    sessions.push({ id: `${date}-review`, date, subject: "review", title: "Flashcard review", href: "/review", minutes: 10, done: false });
  }
  return sessions;
}
