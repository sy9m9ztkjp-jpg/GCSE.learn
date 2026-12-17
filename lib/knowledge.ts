import "server-only";
import fs from "node:fs";
import path from "node:path";
import { getSubjects } from "@/lib/content";
import type { Knowledge } from "@/lib/knowledge-types";
import type { BankQuestion } from "@/lib/practice-types";
import type { Topic } from "@/lib/types";

const ROOT = path.join(process.cwd(), "content", "knowledge");
const cache = new Map<string, Knowledge | null>();

/** Knowledge for "subject/topic", or null. */
export function getKnowledge(key: string): Knowledge | null {
  if (cache.has(key)) return cache.get(key)!;
  const file = path.join(ROOT, `${key}.json`);
  const k = fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as Knowledge) : null;
  cache.set(key, k);
  return k;
}

/** Every knowledge key that exists, e.g. "biology/cell-biology". */
export function knowledgeKeys(): string[] {
  if (!fs.existsSync(ROOT)) return [];
  return fs.readdirSync(ROOT).flatMap((s) =>
    fs
      .readdirSync(path.join(ROOT, s))
      .filter((f) => f.endsWith(".json"))
      .map((f) => `${s}/${f.slice(0, -5)}`),
  );
}

/**
 * Which knowledge a topic uses: its own "subject/topic" plus anything in
 * `draws` (ids in the same subject, or "subject/topic" for another subject,
 * which is how Combined Science reuses Biology, Chemistry and Physics).
 */
export function topicKeys(subject: string, topic: Pick<Topic, "id" | "draws">): string[] {
  const own = `${subject}/${topic.id}`;
  const extra = (topic.draws ?? []).map((d) => (d.includes("/") ? d : `${subject}/${d}`));
  return [...new Set([own, ...extra])];
}

function titleFor(key: string) {
  const [s, t] = key.split("/");
  const subj = getSubjects().find((x) => x.id === s);
  return (
    Object.values(subj?.boards ?? {})
      .flatMap((b) => b!.papers.flatMap((p) => p.topics))
      .find((x) => x.id === t)?.title ?? t.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase())
  );
}

/** Exam-style questions built from one knowledge file. */
export function questionsFromKnowledge(key: string): BankQuestion[] {
  const k = getKnowledge(key);
  if (!k) return [];
  const [subject, topic] = key.split("/");
  const topicTitle = titleFor(key);
  const base = { subject, topic, topicTitle, board: "all", calculator: false } as const;
  const out: BankQuestion[] = k.qs.map(([d, marks, text, ms, tier], i) => ({
    ...base,
    id: `k-${subject}-${topic}-${i}`,
    tier: tier === "f" ? "foundation" : tier === "h" ? "higher" : "both",
    difficulty: d,
    parts: [
      {
        text,
        marks,
        answer:
          ms.length > marks
            ? `Credit any ${marks} of the points below.`
            : ms.length < marks
              ? "Marked in levels: tick each point your answer develops well. Each one is worth about " + Math.round((marks / ms.length) * 10) / 10 + " marks."
              : ms.join(" "),
        markScheme: ms,
      },
    ],
  }));
  // Every key term becomes a 2-mark definition question.
  k.terms.forEach(([term, def], i) =>
    out.push({
      ...base,
      id: `k-${subject}-${topic}-t${i}`,
      tier: "both",
      difficulty: 1,
      parts: [
        {
          text: k.termStyle === "translate" ? `Translate "${term}" into English.` : `Define the term "${term}".`,
          marks: 1,
          answer: def,
          markScheme: [def],
        },
      ],
    }),
  );
  return out;
}

/** All knowledge questions for a subject (including Combined Science draws handled by callers). */
export function knowledgeQuestionsFor(subject: string): BankQuestion[] {
  return knowledgeKeys()
    .filter((k) => k.startsWith(`${subject}/`))
    .flatMap(questionsFromKnowledge);
}
