import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getSubjects } from "@/lib/content";
import type { BankQuestion, PaperEntry, Question } from "@/lib/practice-types";

const CONTENT = path.join(process.cwd(), "content");

/** Every question in content/questions, tagged with subject, board and topic. */
export function getQuestionBank(): BankQuestion[] {
  const root = path.join(CONTENT, "questions");
  if (!fs.existsSync(root)) return [];
  const subjects = getSubjects();
  const out: BankQuestion[] = [];
  for (const subject of fs.readdirSync(root)) {
    const s = subjects.find((x) => x.id === subject);
    if (!s) continue;
    for (const board of fs.readdirSync(path.join(root, subject))) {
      for (const file of fs.readdirSync(path.join(root, subject, board))) {
        if (!file.endsWith(".json")) continue;
        const topic = file.slice(0, -5);
        // Look the topic title up in any board's tree (maths topics are shared).
        const title =
          Object.values(s.boards)
            .flatMap((b) => b!.papers.flatMap((p) => p.topics))
            .find((t) => t.id === topic)?.title ?? topic;
        const qs = JSON.parse(fs.readFileSync(path.join(root, subject, board, file), "utf8")) as Question[];
        qs.forEach((q) => out.push({ ...q, subject, board, topic, topicTitle: title }));
      }
    }
  }
  return out;
}

/** Questions for one topic page: the board's own plus any marked "all". */
export function getTopicQuestions(subject: string, board: string, topic: string) {
  return getQuestionBank().filter((q) => q.subject === subject && q.topic === topic && (q.board === board || q.board === "all"));
}

interface Catalogue {
  subject: string;
  board: string;
  link: string;
  series: { year: number; season: string }[];
  papers: { code: string; name: string; tier?: string; maxMarks?: number }[];
}

/** Expands every catalogue file into one row per paper per exam series, newest first. */
export function getPaperCatalogue(): PaperEntry[] {
  const root = path.join(CONTENT, "papers");
  if (!fs.existsSync(root)) return [];
  const rows: PaperEntry[] = [];
  for (const board of fs.readdirSync(root)) {
    const dir = path.join(root, board);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const file of fs.readdirSync(dir)) {
      const c = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as Catalogue;
      for (const s of c.series)
        for (const p of c.papers)
          rows.push({
            key: `${c.board}-${c.subject}-${s.year}-${s.season.toLowerCase()}-${p.code}`.toLowerCase(),
            subject: c.subject,
            board: c.board,
            year: s.year,
            season: s.season,
            code: p.code,
            name: p.name,
            tier: p.tier,
            maxMarks: p.maxMarks,
            link: c.link,
          });
    }
  }
  return rows.sort((a, b) => b.year - a.year);
}

/** Official past-paper pages, for subjects without a catalogue yet. */
export function getBoardPaperLinks(): Record<string, string> {
  const f = path.join(CONTENT, "papers", "links.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {};
}
